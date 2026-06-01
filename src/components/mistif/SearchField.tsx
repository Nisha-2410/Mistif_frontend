import { Search, ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  initialQuery?: string;
  variant?: "hero" | "compact";
  autoFocus?: boolean;
}

export function SearchField({ initialQuery = "", variant = "hero", autoFocus = false }: Props) {
  const [q, setQ] = useState(initialQuery);
  const navigate = useNavigate();

  function submit(e: FormEvent) {
    e.preventDefault();
    const value = q.trim();
    if (!value) return;
    navigate(`/results?q=${encodeURIComponent(value)}`);
  }

  const isHero = variant === "hero";

  return (
    <form
      onSubmit={submit}
      className={`group relative w-full ${isHero ? "max-w-2xl" : "max-w-xl"} `}
    >
      <div className={`glass flex items-center gap-3 rounded-full pl-5 pr-2 shadow-elegant transition-shadow focus-within:shadow-petal ${isHero ? "py-3" : "py-2"}`}>
        <Search className={`shrink-0 text-primary-deep/70 ${isHero ? "h-5 w-5" : "h-4 w-4"}`} />
        <input
          autoFocus={autoFocus}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tell Mistif about your skin…"
          className={`w-full bg-transparent placeholder:text-muted-foreground/80 focus:outline-none ${isHero ? "text-base sm:text-lg" : "text-sm"}`}
          aria-label="Describe your skin or goal"
        />
        <button
          type="submit"
          className={`group/btn inline-flex items-center gap-2 rounded-full bg-gradient-rose px-5 font-medium text-primary-foreground shadow-soft transition-transform hover:scale-[1.02] active:scale-[0.99] ${isHero ? "h-11 text-sm" : "h-9 text-xs"}`}
        >
          <span>Recommend</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
        </button>
      </div>
    </form>
  );
}
