import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/mistif/Header";
import { Footer } from "@/components/mistif/Footer";
import { GradientBackdrop } from "@/components/mistif/GradientBackdrop";
import { SectionEyebrow } from "@/components/mistif/SectionEyebrow";
import { ArrowRight, Sparkles } from "lucide-react";

const DISCOVERY_PROMPTS = [
  "gentle cleanser for sensitive skin",
  "matte sunscreen for oily skin",
  "hydrating moisturizer for dry skin",
  "serum for acne marks and dullness",
];

const Discover = () => {
  const [selectedPrompt, setSelectedPrompt] = useState(DISCOVERY_PROMPTS[0]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <GradientBackdrop>
        <section className="container pb-12 pt-12 sm:pt-16">
          <div className="mx-auto max-w-2xl text-center">
            <SectionEyebrow>Discover mode</SectionEyebrow>
            <h1 className="mt-3 font-display text-4xl leading-tight text-foreground sm:text-5xl text-balance">
              Explore refined recommendation paths.
            </h1>
            <p className="mt-4 text-muted-foreground text-pretty">
              Choose a direction and let Mistif open a polished recommendation set from your real backend instead of mock swipe data.
            </p>
          </div>
        </section>

        <section className="container pb-40">
          <div className="mx-auto max-w-3xl animate-fade-up">
            <div className="hairline glass rounded-[2rem] p-8 sm:p-10">
              <Sparkles className="mx-auto h-6 w-6 text-primary" />
              <h2 className="mt-4 text-center font-display text-3xl text-foreground">Choose a discovery mood</h2>
              <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground text-pretty">
                This keeps the premium exploration feel while staying aligned with your actual recommendation engine.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {DISCOVERY_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setSelectedPrompt(prompt)}
                    className={`rounded-2xl border px-4 py-4 text-left text-sm transition-colors ${
                      selectedPrompt === prompt
                        ? "border-primary bg-primary/10 text-foreground"
                        : "border-border bg-background/60 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <p className="mx-auto mt-5 max-w-md rounded-2xl bg-primary-soft/60 px-4 py-3 text-center text-sm text-foreground/85 italic">
                "{selectedPrompt}"
              </p>

              <div className="mt-6 text-center">
                <Link
                  to={`/results?q=${encodeURIComponent(selectedPrompt)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-rose px-6 py-3 text-sm font-medium text-primary-foreground shadow-soft"
                >
                  Open recommendations
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </GradientBackdrop>
      <Footer />
    </div>
  );
};

export default Discover;
