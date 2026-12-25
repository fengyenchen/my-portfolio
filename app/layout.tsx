import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { prisma } from '@/lib/db'
import Menu from '@/components/Menu'
import MobileMenu from "@/components/MobileMenu";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yen-Chen, Feng's Portfolio",
  description: "Yen-Chen, Feng's 的數位名片",
  openGraph: {
    title: "馮妍禎 (Feng Yen-Chen) 的作品集",
    description: "這是我的個人作品集，歡迎查看我的作品！ This is my personal portfolio. Feel free to take a look at my work!",
    images: [
      {
        url: "https://lusxdwrmykhitndhsbwp.supabase.co/storage/v1/object/public/my-portfolio/og.png",
        width: 1200,
        height: 630,
        alt: "馮妍禎的作品集",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#f1dd9f",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const infoData = await prisma.info.findFirst()
  
  return (
    <html
      lang="zh-TW"
      className={`${geistSans.variable} ${geistMono.variable} lg:h-full antialiased bg-background`}
    >
      <body className="w-full lg:h-full bg-background text-primary lg:overflow-hidden">
        <div className="min-h-svh lg:min-h-0 lg:h-[calc(100dvh-4rem)] flex flex-col lg:flex-row items-stretch lg:m-8 px-4 pb-4 lg:p-0 lg:gap-8">

          {/* 選單 */}
          <MobileMenu info={infoData} />
          <aside className="hidden lg:block w-80 h-full shrink-0 border border-primary rounded-lg bg-sub-background p-4 overflow-x-hidden overflow-y-auto">
            <Menu info={infoData} />
          </aside>

          {/* 內容：手機版使用整頁捲動，桌機版在面板內捲動 */}
          <main className="flex-1 flex flex-col min-w-0 border border-primary rounded-lg bg-sub-background p-4 sm:p-6 lg:p-8 lg:h-full lg:overflow-x-hidden lg:overflow-y-auto">
            {children}
          </main>

        </div>
      </body>
    </html>
  );
}
