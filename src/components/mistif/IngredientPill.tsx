export function IngredientPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border/70 bg-background/60 px-3 py-1 text-xs text-foreground/80">
      {children}
    </span>
  );
}
