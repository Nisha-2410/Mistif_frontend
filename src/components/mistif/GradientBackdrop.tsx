export function GradientBackdrop({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative blush-bg ${className}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute top-40 right-0 h-80 w-80 rounded-full bg-accent/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-primary-soft/60 blur-3xl" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
