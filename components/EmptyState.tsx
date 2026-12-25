export default function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex-1 flex items-center justify-center p-8 text-primary/80">{children}</div>
  );
}
