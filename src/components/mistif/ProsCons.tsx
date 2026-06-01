import { Check, Minus } from "lucide-react";

export function ProsCons({ pros, cons }: { pros: string[]; cons: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <p className="eyebrow mb-2">Loved for</p>
        <ul className="space-y-2">
          {pros.map((p) => (
            <li key={p} className="flex gap-2 text-sm text-foreground/85">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-deep" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="eyebrow mb-2">Worth knowing</p>
        <ul className="space-y-2">
          {cons.map((c) => (
            <li key={c} className="flex gap-2 text-sm text-muted-foreground">
              <Minus className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
