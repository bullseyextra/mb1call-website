export function Swatch({
  hex,
  className = "h-5 w-5",
}: {
  hex: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 rounded-full border border-white/40 ${className}`}
      style={{ backgroundColor: hex }}
    />
  );
}
