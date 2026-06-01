import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Header } from "@/components/mistif/Header";
import { Footer } from "@/components/mistif/Footer";
import { GradientBackdrop } from "@/components/mistif/GradientBackdrop";
import { SearchField } from "@/components/mistif/SearchField";
import { ProductCard } from "@/components/mistif/ProductCard";
import { CompareDrawer } from "@/components/mistif/CompareDrawer";
import { SectionEyebrow } from "@/components/mistif/SectionEyebrow";
import { getRecommendations } from "@/services/recommend";
import type { Recommendation } from "@/types/mistif";

const Results = () => {
  const [params] = useSearchParams();
  const query = params.get("q")?.trim() ?? "";
  const [recs, setRecs] = useState<Recommendation[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    setRecs(null);
    getRecommendations(query || "balanced glow").then((r) => {
      if (!cancelled) setRecs(r);
    });
    return () => { cancelled = true; };
  }, [query]);

  const top = recs?.[0];
  const rest = useMemo(() => recs?.slice(1) ?? [], [recs]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <GradientBackdrop>
        <section className="container pb-10 pt-12 sm:pt-16">
          <SectionEyebrow>Your edit</SectionEyebrow>
          <div className="mt-3 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <h1 className="font-display text-3xl leading-tight text-foreground sm:text-5xl text-balance">
              {query ? <>For <span className="italic text-primary-deep">"{query}"</span></> : "A balanced glow edit"}
            </h1>
            <SearchField initialQuery={query} variant="compact" />
          </div>
        </section>
      </GradientBackdrop>

      <section className="container space-y-6 pb-32">
        {!recs && <ResultsSkeleton />}

        {top && (
          <div className="animate-fade-up">
            <div className="mb-3 flex items-center gap-3">
              <SectionEyebrow>Top match</SectionEyebrow>
              <span className="h-px flex-1 bg-border" />
            </div>
            <ProductCard rec={top} variant="hero" rank={1} />
          </div>
        )}

        {rest.length > 0 && (
          <div className="animate-fade-up">
            <div className="mb-3 mt-10 flex items-center gap-3">
              <SectionEyebrow>Also recommended</SectionEyebrow>
              <span className="h-px flex-1 bg-border" />
            </div>
            <div className="grid gap-5">
              {rest.map((r, i) => <ProductCard key={r.product.id} rec={r} rank={i + 2} />)}
            </div>
          </div>
        )}
      </section>

      <CompareDrawer />
      <Footer />
    </div>
  );
};

function ResultsSkeleton() {
  return (
    <div className="space-y-5">
      <div className="hairline rounded-[2rem] bg-card p-8">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="aspect-[4/5] rounded-3xl shimmer" />
          <div className="space-y-4">
            <div className="h-3 w-24 rounded-full shimmer" />
            <div className="h-8 w-3/4 rounded-lg shimmer" />
            <div className="h-20 w-full rounded-2xl shimmer" />
            <div className="flex gap-2">
              <div className="h-6 w-24 rounded-full shimmer" />
              <div className="h-6 w-28 rounded-full shimmer" />
            </div>
          </div>
        </div>
      </div>
      {[0, 1, 2].map((i) => (
        <div key={i} className="hairline rounded-[2rem] bg-card p-6">
          <div className="grid gap-6 sm:grid-cols-[160px_1fr]">
            <div className="aspect-square rounded-3xl shimmer sm:aspect-[4/5]" />
            <div className="space-y-3">
              <div className="h-3 w-32 rounded-full shimmer" />
              <div className="h-6 w-2/3 rounded-lg shimmer" />
              <div className="h-16 w-full rounded-2xl shimmer" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Results;
