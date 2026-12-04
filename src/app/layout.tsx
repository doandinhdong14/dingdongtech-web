import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DingDongTech — Hệ sinh thái Đào tạo AI & Vibecoding cho Học sinh THPT",
  description:
    "Hệ sinh thái giáo dục công nghệ tại Việt Nam: Chương trình Đào tạo AI & Vibecoding THPT trong 08 tuần, DingDongSpeak và DingDong LMS Portal.",
  keywords: [
    "DingDongTech",
    "Vibecoding THPT",
    "Đào tạo AI học sinh cấp 3",
    "DingDongSpeak",
    "DingDong LMS",
    "KHKT AI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={inter.variable}>
      <body className="antialiased bg-white text-[#0B0F19] selection:bg-[#D4F638] selection:text-[#0B0F19]">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}

