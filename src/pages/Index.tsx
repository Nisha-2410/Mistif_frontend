import { Link } from "react-router-dom";
import { Sparkles, Wand2, ArrowRight } from "lucide-react";
import { Header } from "@/components/mistif/Header";
import { Footer } from "@/components/mistif/Footer";
import { GradientBackdrop } from "@/components/mistif/GradientBackdrop";
import { SearchField } from "@/components/mistif/SearchField";
import { PromptChip } from "@/components/mistif/PromptChip";
import { SectionEyebrow } from "@/components/mistif/SectionEyebrow";

const PROMPTS = [
  "gentle routine for sensitive, dehydrated skin",
  "non-comedogenic SPF for an oily T-zone",
  "first retinol that won't irritate me",
  "fade post-acne marks without fragrance",
];

const STEPS = [
  {
    n: "01",
    title: "Describe your skin in your own words",
    body: "No quizzes, no tick-boxes. Just tell Mistif what you'd tell a thoughtful friend behind a beauty counter.",
  },
  {
    n: "02",
    title: "Mistif reads between the lines",
    body: "Concerns, skin type, lifestyle and ingredient preferences are matched against a curated catalogue of vetted skincare.",
  },
  {
    n: "03",
    title: "Receive a quietly intelligent edit",
    body: "Ranked recommendations with match scores, reasoning, pros and cons, and elegant side-by-side comparison.",
  },
];

const INGREDIENTS = ["Retinaldehyde", "Niacinamide", "Polyglutamic Acid", "Centella", "Bakuchiol", "Ceramides", "PHA", "Squalane"];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <GradientBackdrop>
        <section className="container relative pb-20 pt-16 sm:pt-24 lg:pt-32">
          <div className="mx-auto max-w-3xl text-center animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
              <Sparkles className="h-3 w-3 text-primary" />
              AI skincare concierge · in beta
            </span>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] text-foreground sm:text-6xl lg:text-7xl text-balance">
              Skincare,
              <span className="italic text-primary-deep"> intuitively </span>
              understood.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg text-pretty">
              Mistif turns the way you actually talk about your skin into a quiet, considered edit of products that genuinely suit you.
            </p>

            <div className="mt-10 flex justify-center">
              <SearchField />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Try</span>
              {PROMPTS.map((p) => <PromptChip key={p}>{p}</PromptChip>)}
            </div>
          </div>

          {/* Floating glass tiles */}
          <div aria-hidden className="pointer-events-none mt-20 hidden lg:grid grid-cols-3 gap-6">
            <div className="glass h-32 rounded-3xl" />
            <div className="glass h-32 translate-y-6 rounded-3xl" />
            <div className="glass h-32 rounded-3xl" />
          </div>
        </section>
      </GradientBackdrop>

      {/* How it works */}
      <section className="container py-24">
        <div className="mb-14 max-w-2xl">
          <SectionEyebrow>How Mistif works</SectionEyebrow>
          <h2 className="mt-3 font-display text-3xl leading-tight text-foreground sm:text-4xl text-balance">
            A concierge experience, refined to three quiet steps.
          </h2>
        </div>

        <div className="grid gap-12 md:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="relative">
              <span className="font-display text-6xl text-primary/30">{s.n}</span>
              <h3 className="mt-3 font-display text-xl text-foreground">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ingredient strip */}
      <section className="border-y border-border/60 bg-gradient-cream py-10">
        <div className="container flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10">
          <SectionEyebrow>Vetted actives</SectionEyebrow>
          <div className="flex flex-1 flex-wrap gap-x-6 gap-y-2 font-display text-lg text-foreground/80">
            {INGREDIENTS.map((i) => <span key={i} className="">{i}</span>)}
          </div>
        </div>
      </section>

      {/* Discover CTA */}
      <section className="container py-24">
        <div className="hairline glass relative overflow-hidden rounded-[2.5rem] p-10 sm:p-14">
          <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <SectionEyebrow>Discover mode</SectionEyebrow>
              <h2 className="mt-3 font-display text-3xl text-foreground sm:text-4xl text-balance">
                Not sure what to ask? Swipe through a curated edit.
              </h2>
              <p className="mt-3 max-w-xl text-muted-foreground text-pretty">
                A calm, card-by-card discovery flow that learns your taste — then refines your recommendations.
              </p>
            </div>
            <Link
              to="/discover"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.02]"
            >
              <Wand2 className="h-4 w-4" />
              Open Discover
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
