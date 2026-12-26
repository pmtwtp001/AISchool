import type { Metadata } from "next";
import { Noto_Sans_TC } from "next/font/google";
import { FontSizeBootScript } from "@/components/FontSizeBootScript";
import { Providers } from "@/components/Providers";
import "./globals.css";

const noto = Noto_Sans_TC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Jordan AI 學院｜提示詞小卡",
  description: "Jordan 學員專用提示詞工具",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant" suppressHydrationWarning>
      <body className={`${noto.className} antialiased`}>
        <FontSizeBootScript />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
