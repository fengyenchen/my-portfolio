export default function Loading() {
  return (
    <div role="status" aria-label="載入中" className="flex-1 flex flex-col justify-center items-center gap-8">
      <div className="skeleton h-14 w-3/4 max-w-md" />
      <div className="skeleton h-5 w-1/2 max-w-xs" />
    </div>
  );
}
