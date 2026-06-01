import { Link } from "react-router-dom";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`group inline-flex items-baseline gap-1 ${className}`} aria-label="Mistif home">
      <span className="font-display text-2xl tracking-tight text-foreground">Mistif</span>
      <span className="h-1.5 w-1.5 rounded-full bg-primary transition-transform group-hover:scale-125" />
    </Link>
  );
}
