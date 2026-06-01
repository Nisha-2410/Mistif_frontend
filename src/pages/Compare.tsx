import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Header } from "@/components/mistif/Header";
import { Footer } from "@/components/mistif/Footer";
import { GradientBackdrop } from "@/components/mistif/GradientBackdrop";
import { SectionEyebrow } from "@/components/mistif/SectionEyebrow";
import { CompareTable } from "@/components/mistif/CompareTable";
import { useCompare } from "@/context/CompareContext";
import { getProductsByIds, getRecommendations } from "@/services/recommend";
import { ArrowLeft } from "lucide-react";

const Compare = () => {
  const [params] = useSearchParams();
  const ctx = useCompare();
  const ids = useMemo(() => {
    const fromUrl = (params.get("ids") ?? "").split(",").filter(Boolean);
    return fromUrl.length ? fromUrl : ctx.ids;
  }, [params, ctx.ids]);

  const products = getProductsByIds(ids);
  const [scores, setScores] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!products.length) return;
    getRecommendations("balanced everyday glow").then((recs) => {
      const map: Record<string, number> = {};
      recs.forEach((r) => { map[r.product.id] = r.matchScore; });
      // Backfill any missing with a neutral score
      products.forEach((p) => { if (map[p.id] === undefined) map[p.id] = 78; });
      setScores(map);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join(",")]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <GradientBackdrop>
        <section className="container pb-10 pt-12 sm:pt-16">
          <SectionEyebrow>Side by side</SectionEyebrow>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h1 className="font-display text-3xl leading-tight text-foreground sm:text-5xl text-balance">
              A quiet, considered comparison.
            </h1>
            <Link to="/results" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" /> Back to recommendations
            </Link>
          </div>
        </section>
      </GradientBackdrop>

      <section className="container pb-24">
        {products.length === 0 ? (
          <div className="hairline rounded-[2rem] bg-card p-12 text-center">
            <h2 className="font-display text-2xl text-foreground">Nothing to compare yet</h2>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground text-pretty">
              Head back to your recommendations and tap "Compare" on any two or more products.
            </p>
            <Link to="/results" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-rose px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-soft">
              See recommendations
            </Link>
          </div>
        ) : (
          <CompareTable products={products} scores={scores} onRemove={(id) => ctx.remove(id)} />
        )}
      </section>

      <Footer />
    </div>
  );
};

export default Compare;
