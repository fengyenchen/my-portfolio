"use client";

import { useRef } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Info } from "@prisma/client";
import { navItems, SocialLinks } from "@/components/navigation";
import { cn } from "@/lib/utils";

export default function MobileMenu({ info }: { info: Info | null }) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const pathname = usePathname();
    const close = () => dialogRef.current?.close();

    return (
        <header className="lg:hidden sticky top-0 z-40 -mx-4 px-4 py-3 flex items-center justify-between bg-background">
            <Link href="/" className="font-bold tracking-widest text-primary">
                {info?.name}
            </Link>

            {/* 漢堡按鈕 */}
            <button
                type="button"
                onClick={() => dialogRef.current?.showModal()}
                aria-label="開啟選單"
                className="text-primary bg-sub-background p-2 rounded-md border border-primary"
            >
                <Menu className="w-6 h-6" />
            </button>

            {/* 側邊導覽欄：使用原生 dialog，自帶 Esc 關閉與焦點管理 */}
            <dialog
                ref={dialogRef}
                aria-label="選單"
                // 點到 dialog 本身代表點在遮罩上
                onClick={(e) => e.target === e.currentTarget && close()}
                className="mobile-drawer m-0 ml-auto h-dvh max-h-none w-72 max-w-[85vw] bg-sub-background text-primary"
            >
                <div className="min-h-full p-6 flex flex-col gap-6">
                    <div className="flex justify-end">
                        <button type="button" onClick={close} aria-label="關閉選單" className="p-2 -m-2">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <nav aria-label="主選單" className="flex flex-col gap-2 text-sm font-medium">
                        {navItems.map((item) => {
                            const isActive = pathname === item.path;

                            return (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    onClick={close}
                                    aria-current={isActive ? "page" : undefined}
                                    className={cn(
                                        "py-3 rounded-md font-mono text-center transition-colors duration-200",
                                        isActive ? "bg-primary text-white" : "hover:bg-primary/10"
                                    )}
                                >
                                    {item.name}
                                </Link>
                            );
                        })}
                    </nav>

                    <SocialLinks info={info} />
                </div>
            </dialog>
        </header>
    );
}
