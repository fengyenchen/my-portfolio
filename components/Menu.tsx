"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Info } from "@prisma/client";
import FadeImage from "@/components/FadeImage";
import { navItems, SocialLinks } from "@/components/navigation";
import { cn } from "@/lib/utils";

interface MenuProps {
  info: Info | null // 預防資料庫是空的時候
}

export default function Menu({ info }: MenuProps) {
  const pathname = usePathname();

  return (
    <div className="menu flex flex-col items-center px-2 py-4">
      {/* 大頭貼 */}
      <FadeImage
        src={info?.imgSrc || 'https://lusxdwrmykhitndhsbwp.supabase.co/storage/v1/object/public/my-portfolio/favicon.png'}
        alt={info?.name || "馮妍禎"}
        sizes="112px"
        frameClassName="w-28 h-28 rounded-full mb-4 ring-1 ring-primary/20 ring-offset-4 ring-offset-sub-background"
        className="grayscale hover:grayscale-0"
      />

      <p className="text-lg font-bold text-center tracking-widest text-primary">{info?.name}</p>
      <p className="text-center text-xs text-primary/70 font-mono mt-0.5 mb-5">{info?.role}</p>

      <SocialLinks info={info} />

      {/* 選單列表 */}
      <nav aria-label="主選單" className="w-full flex flex-col gap-3 mt-6">
        {navItems.map((item) => {
          const isActive = pathname === item.path;

          return (
            <Link
              key={item.path}
              href={item.path}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex justify-center items-center border px-4 py-2.5 rounded-md text-sm font-mono font-bold tracking-wide transition-colors duration-200",
                isActive
                  ? "bg-primary border-primary text-white"
                  : "border-primary/40 text-primary/80 hover:border-primary hover:bg-primary/10 hover:text-primary"
              )}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
