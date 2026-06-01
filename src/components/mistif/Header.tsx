import { NavLink } from "react-router-dom";
import { Wordmark } from "./Wordmark";

const linkBase = "text-sm text-muted-foreground hover:text-foreground transition-colors";
const linkActive = "text-foreground";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between">
        <Wordmark />
        <nav className="flex items-center gap-7">
          <NavLink to="/results" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ""}`}>
            Recommend
          </NavLink>
          <NavLink to="/discover" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ""}`}>
            Discover
          </NavLink>
          <NavLink to="/compare" className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ""}`}>
            Compare
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
