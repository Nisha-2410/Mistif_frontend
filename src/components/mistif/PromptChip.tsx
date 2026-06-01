import { useNavigate } from "react-router-dom";

export function PromptChip({ children }: { children: string }) {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate(`/results?q=${encodeURIComponent(children)}`)}
      className="rounded-full border border-border/80 bg-card/70 px-4 py-2 text-sm text-foreground/80 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-foreground hover:shadow-soft"
    >
      {children}
    </button>
  );
}
