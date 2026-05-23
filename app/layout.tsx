import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "毛茸茸星球 | 宠物洗护店",
  description:
    "毛茸茸星球宠物洗护店，提供猫狗洗澡、美容修剪、SPA 养护、除味护理和预约服务。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
