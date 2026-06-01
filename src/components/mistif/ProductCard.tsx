import { useState } from "react";
import { ChevronDown, Plus, Check, Star } from "lucide-react";
import type { Recommendation } from "@/types/mistif";
import { MatchScoreRing } from "./MatchScoreRing";
import { IngredientPill } from "./IngredientPill";
import { ProsCons } from "./ProsCons";
import { useCompare } from "@/context/CompareContext";

interface Props {
  rec: Recommendation;
  variant?: "list" | "hero";
  rank?: number;
}

export function ProductCard({ rec, variant = "list", rank }: Props) {
  const [open, setOpen] = useState(false);
  const { has, toggle } = useCompare();
  const checked = has(rec.product.id);
  const p = rec.product;
  const isHero = variant === "hero";

  return (
    <article
      className={`group relative overflow-hidden rounded-[2rem] bg-card/80 shadow-soft transition-shadow hover:shadow-elegant ${isHero ? "p-6 sm:p-8" : "p-5 sm:p-6"} hairline backdrop-blur-sm`}
    >
      {rank !== undefined && (
        <span className="absolute right-6 top-6 font-display text-xs uppercase tracking-[0.25em] text-muted-foreground">
          #{String(rank).padStart(2, "0")}
        </span>
      )}

      <div className="flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <p className="eyebrow">{p.brand}</p>
              <span className="h-1 w-1 rounded-full bg-primary/50" />
              <p className="eyebrow">{p.category}</p>
            </div>
            <h3 className={`font-display ${isHero ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"} text-foreground leading-tight text-balance`}>
              {p.name}
            </h3>
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{p.tagline}</p>
          </div>
          <MatchScoreRing score={rec.matchScore} size={isHero ? 84 : 64} />
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-2xl bg-primary-soft/60 p-4">
            <p className="eyebrow mb-1.5">Why it fits you</p>
            <p className="text-sm leading-relaxed text-foreground/90 text-pretty">{rec.whyItFits}</p>
          </div>

          <div className="rounded-2xl border border-border/60 bg-background/55 p-4">
            <p className="eyebrow mb-2">At a glance</p>
            <div className="space-y-2 text-sm text-foreground/85">
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">Texture</span>
                <span>{p.texture}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">Finish</span>
                <span>{p.finish}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-muted-foreground">Size</span>
                <span>{p.size}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {p.keyIngredients.slice(0, 4).map((i) => <IngredientPill key={i}>{i}</IngredientPill>)}
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1 text-foreground/80">
              <Star className="h-3.5 w-3.5 fill-primary text-primary" />
              {p.rating}
            </span>
            <span>{p.reviewCount.toLocaleString()} reviews</span>
            <span className="text-foreground/80">₹{p.price}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggle(p.id)}
              aria-pressed={checked}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                checked
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background/70 text-foreground/80 hover:border-primary/60 hover:text-foreground"
              }`}
            >
              {checked ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              {checked ? "Added" : "Compare"}
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground/80 hover:text-foreground"
              aria-expanded={open}
            >
              {open ? "Less" : "Details"}
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>

        <div
          className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "grid-rows-[1fr] mt-2" : "grid-rows-[0fr]"}`}
        >
          <div className="overflow-hidden">
            <div className="space-y-5 border-t border-border/70 pt-5">
              <div>
                <p className="eyebrow mb-2">Review summary</p>
                <p className="text-sm leading-relaxed text-foreground/85 text-pretty">{p.reviewSummary}</p>
              </div>
              <ProsCons pros={p.pros} cons={p.cons} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
