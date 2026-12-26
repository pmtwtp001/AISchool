import { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { findAccount } from "./store";
import { findRosterRow, normalizeStudentId, verifyStudentLogin } from "./roster";

export const authOptions: AuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  providers: [
    CredentialsProvider({
      id: "student",
      name: "学员学号",
      credentials: {
        studentId: { label: "学号", type: "text" },
        pin: { label: "密码", type: "password" },
      },
      async authorize(credentials) {
        const studentId = normalizeStudentId(credentials?.studentId ?? "");
        const pin = credentials?.pin ?? "";
        if (!studentId || !pin) return null;
        const row = await verifyStudentLogin(studentId, pin);
        if (!row) return null;
        return {
          id: row.studentId,
          name: row.name,
          email: `${row.studentId}@student.cs`,
        };
      },
    }),
  ],
  callbacks: {
    async redirect({ url, baseUrl }) {
      const portalRoots = ["/ai", "/learn", "/prompts", "/resources", "/studio"];
      let path = url;
      if (url.startsWith(baseUrl)) {
        path = url.slice(baseUrl.length) || "/";
      }
      if (!path.startsWith("/")) {
        return `${baseUrl}/student`;
      }
      if (portalRoots.some((prefix) => path.startsWith(prefix))) {
        return `${baseUrl}/student`;
      }
      if (path.startsWith("/")) {
        return `${baseUrl}${path}`;
      }
      return `${baseUrl}/student`;
    },
    async signIn({ user, account }) {
      if (account?.provider !== "student" || !user.id) return false;
      const row = await findRosterRow(user.id);
      return row?.status === "active";
    },
    async jwt({ token, user }) {
      if (user?.id) {
        token.studentId = normalizeStudentId(user.id);
      }
      const studentId = token.studentId;
      if (!studentId) return token;
      const saved = await findAccount(studentId);
      if (!saved) {
        token.role = undefined;
        token.status = "disabled";
        token.modules = undefined;
        return token;
      }
      token.role = saved.role;
      token.status = saved.status;
      token.modules = saved.modules;
      token.name = saved.name;
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.studentId = token.studentId;
        session.user.name = token.name ?? session.user.name;
        session.user.role = token.role;
        session.user.status = token.status;
        session.user.modules = token.modules;
      }
      return session;
    },
  },
};