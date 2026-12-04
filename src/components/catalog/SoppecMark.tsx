export function SoppecMark({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-ink ${className}`}>
      <span
        aria-hidden="true"
        className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-ink font-display text-2xl leading-none"
      >
        S
      </span>
      <span>
        <span className="block font-display text-2xl tracking-wide">SOPPEC</span>
        <span className="block text-sm text-ink-3">Your peace of mind</span>
      </span>
    </div>
  );
}
