import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTheme } from "../context/ThemeContext.jsx";
import { clearToken } from "../lib/auth.js";

function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      className={`rounded-full border border-border bg-card p-2 text-lg transition-colors hover:border-brand ${className}`}
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}

export default function Navbar() {
  const navigate = useNavigate();
  const user = useSelector((s) => s.user);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    clearToken();
    closeMenu();
    navigate("/login", { replace: true });
  };

  const linkClass = ({ isActive }) =>
    `heading-track text-xs transition-colors ${
      isActive ? "text-brand" : "text-muted-foreground hover:text-foreground"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `heading-track block rounded-lg px-3 py-2 text-sm transition-colors ${
      isActive ? "bg-brand/10 text-brand" : "text-muted-foreground hover:text-foreground"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <NavLink to="/dashboard" className="heading-track text-xl" onClick={closeMenu}>
          Cine<span className="text-brand">Track</span>
        </NavLink>

        {/* Desktop nav — hidden on mobile to avoid horizontal overflow */}
        <nav className="hidden items-center gap-6 md:flex">
          <NavLink to="/dashboard" className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/profile" className={linkClass}>
            Profile
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="text-xs text-muted-foreground">
            Hi, <span className="font-semibold text-foreground">{user.name}</span>
          </span>
          <ThemeToggle />
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg bg-brand px-3 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-brand-hover"
          >
            Logout
          </button>
        </div>

        {/* Mobile hamburger — only visible below md */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-foreground md:hidden"
        >
          <span className="sr-only">Toggle menu</span>
          {menuOpen ? (
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile dropdown panel */}
      {menuOpen && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            <NavLink to="/dashboard" className={mobileLinkClass} onClick={closeMenu}>
              Dashboard
            </NavLink>
            <NavLink to="/profile" className={mobileLinkClass} onClick={closeMenu}>
              Profile
            </NavLink>
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
            <span className="text-xs text-muted-foreground">
              Hi, <span className="font-semibold text-foreground">{user.name}</span>
            </span>
            <ThemeToggle />
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-4 w-full rounded-lg bg-brand py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-brand-hover"
          >
            Logout
          </button>
        </div>
      )}
    </header>
  );
}
