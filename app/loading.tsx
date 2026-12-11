export default function Loading() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center bg-ink px-[clamp(20px,4vw,64px)]">
      <div className="flex flex-col items-center gap-4">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-hairline border-t-coral" />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          Loading
        </p>
      </div>
    </div>
  );
}
