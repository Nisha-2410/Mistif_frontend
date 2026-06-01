import type { Product } from "@/types/mistif";
import { MatchScoreRing } from "./MatchScoreRing";
import { IngredientPill } from "./IngredientPill";
import { X } from "lucide-react";

interface Props {
  products: Product[];
  scores?: Record<string, number>;
  onRemove?: (id: string) => void;
}

const ROWS: Array<{ label: string; render: (p: Product) => React.ReactNode; best?: (ps: Product[]) => string | null }> = [
  { label: "Best for", render: (p) => p.suitedFor.join(", ") },
  { label: "Targets", render: (p) => p.targets.slice(0, 4).map((t) => t.replace("-", " ")).join(", ") },
  {
    label: "Key ingredients",
    render: (p) => (
      <div className="flex flex-wrap gap-1.5">
        {p.keyIngredients.map((i) => <IngredientPill key={i}>{i}</IngredientPill>)}
      </div>
    ),
  },
  { label: "Texture", render: (p) => p.texture },
  { label: "Finish", render: (p) => p.finish },
  { label: "Avoid if", render: (p) => (p.avoidIf.length ? p.avoidIf.join(", ") : "—") },
  {
    label: "Rating",
    render: (p) => `${p.rating} · ${p.reviewCount.toLocaleString()} reviews`,
    best: (ps) => ps.reduce((a, b) => (a.rating >= b.rating ? a : b)).id,
  },
  {
    label: "Price",
    render: (p) => `₹${p.price} · ${p.size}`,
    best: (ps) => ps.reduce((a, b) => (a.price <= b.price ? a : b)).id,
  },
  { label: "Review summary", render: (p) => p.reviewSummary },
];

export function CompareTable({ products, scores, onRemove }: Props) {
  if (products.length === 0) return null;
  const cols = `minmax(140px,180px) repeat(${products.length}, minmax(240px,1fr))`;

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[720px]">
        <div className="sticky top-16 z-10 grid items-end gap-4 border-b border-border/70 bg-background/85 py-6 backdrop-blur-xl" style={{ gridTemplateColumns: cols }}>
          <div className="eyebrow self-end">Compare</div>
          {products.map((p) => (
            <div key={p.id} className="relative rounded-[1.5rem] border border-border/70 bg-card/60 p-4">
              {onRemove && (
                <button onClick={() => onRemove(p.id)} aria-label={`Remove ${p.name}`} className="absolute right-3 top-3 rounded-full bg-card p-1 text-muted-foreground shadow-soft hover:text-foreground">
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="eyebrow mb-1">{p.brand}</p>
                  <h3 className="font-display text-lg leading-tight text-foreground text-balance">{p.name}</h3>
                </div>
                {scores?.[p.id] !== undefined && <MatchScoreRing score={scores[p.id]} size={48} label={false} />}
              </div>
              <div className="mt-4 space-y-1 text-sm text-muted-foreground">
                <div>{p.category}</div>
                <div>{p.size}</div>
                <div className="text-foreground/85">₹{p.price}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="divide-y divide-border/60">
          {ROWS.map((row) => {
            const bestId = row.best?.(products) ?? null;
            return (
              <div key={row.label} className="grid items-start gap-4 py-5" style={{ gridTemplateColumns: cols }}>
                <div className="eyebrow pt-0.5">{row.label}</div>
                {products.map((p) => (
                  <div key={p.id} className={`text-sm text-foreground/85 text-pretty ${bestId === p.id ? "border-b border-primary/60 pb-1 -mb-1" : ""}`}>
                    {row.render(p)}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
