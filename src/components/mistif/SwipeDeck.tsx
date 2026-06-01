import { useMemo, useState } from "react";
import { motion, useMotionValue, useTransform, type PanInfo, AnimatePresence } from "framer-motion";
import { Heart, X, Bookmark } from "lucide-react";
import type { Product } from "@/types/mistif";
import { IngredientPill } from "./IngredientPill";

interface Props {
  products: Product[];
  onDecision: (id: string, decision: "love" | "pass" | "save") => void;
  onEnd: () => void;
}

export function SwipeDeck({ products, onDecision, onEnd }: Props) {
  const [index, setIndex] = useState(0);
  const visible = useMemo(() => products.slice(index, index + 3).reverse(), [products, index]);

  function decide(id: string, decision: "love" | "pass" | "save") {
    onDecision(id, decision);
    setIndex((i) => {
      const next = i + 1;
      if (next >= products.length) onEnd();
      return next;
    });
  }

  if (index >= products.length) {
    return null;
  }

  return (
    <div className="relative mx-auto h-[520px] w-full max-w-sm">
      <AnimatePresence>
        {visible.map((p, i) => {
          const isTop = i === visible.length - 1;
          return (
            <SwipeCard
              key={p.id}
              product={p}
              depth={visible.length - 1 - i}
              isTop={isTop}
              onDecide={(d) => decide(p.id, d)}
            />
          );
        })}
      </AnimatePresence>

      <div className="absolute -bottom-16 left-0 right-0 flex items-center justify-center gap-5">
        <button
          onClick={() => decide(products[index].id, "pass")}
          aria-label="Pass"
          className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card text-muted-foreground shadow-soft transition-all hover:scale-105 hover:text-foreground"
        ><X className="h-5 w-5" /></button>
        <button
          onClick={() => decide(products[index].id, "save")}
          aria-label="Save for later"
          className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-foreground/70 shadow-soft transition-all hover:scale-105"
        ><Bookmark className="h-4 w-4" /></button>
        <button
          onClick={() => decide(products[index].id, "love")}
          aria-label="Love"
          className="grid h-12 w-12 place-items-center rounded-full bg-gradient-rose text-primary-foreground shadow-petal transition-all hover:scale-105"
        ><Heart className="h-5 w-5" /></button>
      </div>
    </div>
  );
}

function SwipeCard({
  product, depth, isTop, onDecide,
}: { product: Product; depth: number; isTop: boolean; onDecide: (d: "love" | "pass" | "save") => void }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-12, 12]);
  const loveOpacity = useTransform(x, [40, 140], [0, 1]);
  const passOpacity = useTransform(x, [-140, -40], [1, 0]);

  function onEnd(_: unknown, info: PanInfo) {
    if (info.offset.x > 120) onDecide("love");
    else if (info.offset.x < -120) onDecide("pass");
    else if (info.offset.y < -120) onDecide("save");
  }

  return (
    <motion.div
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.6}
      onDragEnd={onEnd}
      style={{ x, rotate }}
      initial={{ scale: 1 - depth * 0.04, y: depth * 12, opacity: depth > 1 ? 0 : 1 }}
      animate={{ scale: 1 - depth * 0.04, y: depth * 12, opacity: depth > 1 ? 0 : 1 }}
      exit={{ x: x.get() > 0 ? 400 : x.get() < 0 ? -400 : 0, opacity: 0, transition: { duration: 0.35 } }}
      className={`absolute inset-0 ${isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"}`}
    >
      <div className="hairline relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-card p-6 shadow-elegant">
        <motion.div style={{ opacity: loveOpacity }} className="absolute left-6 top-6 rounded-full bg-primary px-3 py-1 text-xs font-medium uppercase tracking-widest text-primary-foreground shadow-soft">
          Loved
        </motion.div>
        <motion.div style={{ opacity: passOpacity }} className="absolute right-6 top-6 rounded-full bg-foreground/80 px-3 py-1 text-xs font-medium uppercase tracking-widest text-background shadow-soft">
          Pass
        </motion.div>

        <div className="space-y-4 pt-8">
          <p className="eyebrow">{product.brand}</p>
          <h3 className="font-display text-3xl leading-tight text-foreground">{product.name}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{product.tagline}</p>
          <div className="rounded-2xl bg-primary-soft/60 p-4">
            <p className="eyebrow mb-1.5">Focus</p>
            <p className="text-sm text-foreground/90">{product.targets.slice(0, 3).map((target) => target.replace("-", " ")).join(", ")}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {product.keyIngredients.slice(0, 3).map((i) => <IngredientPill key={i}>{i}</IngredientPill>)}
          </div>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{product.texture}</span>
            <span>₹{product.price}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
