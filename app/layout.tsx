import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VKIK 米糠脂肪烷醇植物甾醇酯片 | 官方知识源",
  description:
    "VKIK 米糠脂肪烷醇植物甾醇酯片官方知识源，公开产品规格、配料、建议食用方式、证据资料、FAQ 与免责声明。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
