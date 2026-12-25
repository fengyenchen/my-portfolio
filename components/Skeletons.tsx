import { cn } from "@/lib/utils";

interface CardGridSkeletonProps {
  title: string;
  imageClassName: string;
  gridClassName?: string;
}

export function CardGridSkeleton({ title, imageClassName, gridClassName }: CardGridSkeletonProps) {
  return (
    <div role="status" aria-label="載入中">
      <h1 className="page-title">{title}</h1>
      <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6", gridClassName)}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="border border-primary/20 rounded-lg p-4">
            <div className={cn("skeleton w-full mb-4", imageClassName)} />
            <div className="skeleton h-5 w-1/2 mb-3" />
            <div className="skeleton h-4 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function TextSkeleton() {
  return (
    <div role="status" aria-label="載入中" className="flex flex-col gap-4">
      <div className="skeleton h-7 w-1/2 mb-4" />
      {["w-full", "w-11/12", "w-full", "w-4/5", "w-2/3"].map((width, i) => (
        <div key={i} className={cn("skeleton h-4", width)} />
      ))}
    </div>
  );
}
