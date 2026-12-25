import { ModuleAccess, UserRole, UserStatus } from "@/lib/types";
import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      studentId?: string;
      role?: UserRole;
      status?: UserStatus;
      modules?: ModuleAccess;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    studentId?: string;
    role?: UserRole;
    status?: UserStatus;
    modules?: ModuleAccess;
  }
}