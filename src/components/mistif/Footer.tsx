export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="container flex flex-col items-start justify-between gap-6 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center">
        <p className="font-display text-base text-foreground">Mistif</p>
        <p className="max-w-md text-pretty">
          A quietly intelligent skincare concierge. Built as a beauty-tech college project.
        </p>
        <p>© {new Date().getFullYear()} Mistif Studio</p>
      </div>
    </footer>
  );
}
