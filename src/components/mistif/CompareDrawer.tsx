import { Link } from "react-router-dom";
import { X, GitCompare } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCompare } from "@/context/CompareContext";
import { getProductsByIds } from "@/services/recommend";

export function CompareDrawer() {
  const { ids, remove, clear } = useCompare();
  const items = getProductsByIds(ids);
  const visible = items.length >= 1;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4"
        >
          <div className="pointer-events-auto glass flex w-full max-w-2xl items-center gap-3 rounded-full px-3 py-2 shadow-petal">
            <span className="ml-2 hidden text-xs uppercase tracking-[0.22em] text-primary-deep sm:inline">Compare</span>
            <div className="flex flex-1 items-center gap-2 overflow-x-auto">
              {items.map((p) => (
                <div key={p.id} className="group relative flex shrink-0 items-center gap-2 rounded-full bg-background/70 px-3 py-2">
                  <div className="hidden h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-[10px] font-medium uppercase tracking-[0.2em] text-primary sm:flex">
                    {p.brand.slice(0, 2)}
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <span className="hidden max-w-[120px] truncate text-xs text-foreground/85 sm:inline">{p.name}</span>
                    <span className="hidden text-[10px] uppercase tracking-[0.18em] text-muted-foreground sm:inline">{p.category}</span>
                  </div>
                  <button onClick={() => remove(p.id)} aria-label={`Remove ${p.name}`} className="text-muted-foreground hover:text-foreground">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
              {items.length < 4 && (
                <span className="hidden shrink-0 text-xs text-muted-foreground sm:inline">Add up to {4 - items.length} more</span>
              )}
            </div>
            <button onClick={clear} className="hidden text-xs text-muted-foreground hover:text-foreground sm:inline">Clear</button>
            <Link
              to={`/compare?ids=${ids.join(",")}`}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium ${items.length >= 2 ? "bg-gradient-rose text-primary-foreground shadow-soft" : "bg-muted text-muted-foreground pointer-events-none"}`}
            >
              <GitCompare className="h-3.5 w-3.5" />
              Open compare
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
