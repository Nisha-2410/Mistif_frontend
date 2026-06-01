const GRADIENTS: Record<string, string> = {
  "rose-1": "from-[hsl(350_70%_88%)] via-[hsl(18_60%_92%)] to-[hsl(350_50%_82%)]",
  "rose-2": "from-[hsl(348_55%_80%)] via-[hsl(12_55%_90%)] to-[hsl(350_40%_74%)]",
  "rose-3": "from-[hsl(350_65%_92%)] via-[hsl(20_60%_94%)] to-[hsl(350_45%_82%)]",
  "rose-4": "from-[hsl(348_60%_84%)] via-[hsl(15_55%_92%)] to-[hsl(350_45%_78%)]",
  "rose-5": "from-[hsl(350_55%_88%)] via-[hsl(22_55%_94%)] to-[hsl(350_40%_80%)]",
  "blush-1": "from-[hsl(18_60%_92%)] via-[hsl(350_55%_88%)] to-[hsl(36_55%_84%)]",
  "blush-2": "from-[hsl(18_55%_94%)] via-[hsl(348_45%_86%)] to-[hsl(348_30%_76%)]",
  "blush-3": "from-[hsl(20_55%_92%)] via-[hsl(350_45%_88%)] to-[hsl(350_30%_78%)]",
  "nude-1": "from-[hsl(28_45%_90%)] via-[hsl(18_45%_88%)] to-[hsl(348_30%_80%)]",
  "nude-2": "from-[hsl(30_45%_92%)] via-[hsl(20_45%_88%)] to-[hsl(348_25%_80%)]",
  "nude-3": "from-[hsl(28_40%_88%)] via-[hsl(18_40%_84%)] to-[hsl(350_25%_74%)]",
  "gold-1": "from-[hsl(36_55%_88%)] via-[hsl(28_50%_86%)] to-[hsl(350_40%_82%)]",
};

function isRealImage(image: string) {
  return image.startsWith("/") || image.startsWith("http");
}

export function ProductImage({
  image, className = "", aspect = "aspect-[4/5]", initials,
}: { image: string; className?: string; aspect?: string; initials?: string }) {
  if (isRealImage(image)) {
    return (
      <div className={`relative overflow-hidden rounded-3xl bg-white/70 ${aspect} ${className}`}>
        <img
          src={image}
          alt={initials ? `${initials} product` : "Product image"}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const grad = GRADIENTS[image] ?? GRADIENTS["rose-1"];
  return (
    <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${grad} ${aspect} ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(0_0%_100%_/_0.6),transparent_60%)]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="h-40 w-24 rounded-[28px] bg-gradient-to-b from-white/70 to-white/30 shadow-[0_20px_40px_-15px_rgba(120,60,70,0.3)] backdrop-blur-[2px]" />
          <div className="absolute left-1/2 top-[-10px] h-4 w-10 -translate-x-1/2 rounded-md bg-foreground/70" />
          {initials && (
            <span className="absolute inset-0 flex items-center justify-center font-display text-xs uppercase tracking-[0.3em] text-foreground/60">
              {initials}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
