"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface FadeImageProps extends Omit<ImageProps, "fill" | "onLoad" | "onError"> {
  /** 外框樣式，用來決定圖片比例 */
  frameClassName?: string;
}

/** 填滿外框的圖片：載入前顯示佔位底色，載入後淡入。每張圖各自管理狀態，不會牽動整頁重繪。 */
export default function FadeImage({ frameClassName, className, alt, ...props }: FadeImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  return (
    <div className={cn("relative overflow-hidden rounded-md bg-primary/5", frameClassName)}>
      {status === "loading" && <div className="skeleton absolute inset-0" />}
      {status === "error" ? (
        <div className="absolute inset-0 flex items-center justify-center p-4 text-center text-xs text-primary/60">
          圖片暫時無法載入
        </div>
      ) : (
        <Image
          {...props}
          alt={alt}
          fill
          className={cn(
            "object-cover transition duration-500 ease-out",
            // 優先載入的圖片直接顯示，不等 JavaScript 啟動
            status === "loading" && !props.preload && "opacity-0",
            className
          )}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
        />
      )}
    </div>
  );
}
