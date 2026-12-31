import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Gift, Menu, X, Sparkles } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore Gifts' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/dashboard', label: 'My Gifts' },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-blush-500 to-lav-400 shadow-lg shadow-blush-500/30 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
        <Gift className="h-5 w-5 text-white" strokeWidth={2.2} />
      </span>
      <span
        className={`font-display text-xl font-semibold tracking-tight ${
          light ? 'text-white' : 'text-cream'
        }`}
      >
        Surprise <span className="text-blush-400">Studio</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // close the mobile menu whenever the route changes
  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="sticky top-0 z-50">
      <div className="glass-strong border-b border-white/10">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Logo />
          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-white/12 text-white'
                      : 'text-white/65 hover:text-white hover:bg-white/6'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>
          <div className="hidden md:block">
            <Link to="/create" className="btn btn-primary !px-5 !py-2.5 text-sm">
              <Sparkles className="h-4 w-4" />
              Create a Surprise
            </Link>
          </div>
          <button
            className="grid h-10 w-10 place-items-center rounded-xl text-white/80 hover:bg-white/10 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
        {open && (
          <div className="border-t border-white/10 px-4 pb-5 pt-2 md:hidden">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive ? 'bg-white/10 text-white' : 'text-white/70 hover:bg-white/5'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link to="/create" className="btn btn-primary mt-3 w-full">
              <Sparkles className="h-4 w-4" />
              Create a Surprise
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-3 text-sm leading-relaxed text-white/50">
              Handmade digital surprises, delivered with a single link. Made with love for
              the people who matter most.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-10 gap-y-3 text-sm">
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-white/80">Create</span>
              <Link to="/create" className="text-white/50 hover:text-white transition-colors">Gift Builder</Link>
              <Link to="/explore" className="text-white/50 hover:text-white transition-colors">Explore Gifts</Link>
              <Link to="/dashboard" className="text-white/50 hover:text-white transition-colors">My Gifts</Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-semibold text-white/80">Company</span>
              <Link to="/pricing" className="text-white/50 hover:text-white transition-colors">Pricing</Link>
              <Link to="/" className="text-white/50 hover:text-white transition-colors">Home</Link>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-xs text-white/35 sm:flex-row">
          <span>© {new Date().getFullYear()} Surprise Studio. All rights reserved.</span>
          <span>Crafted with love, one surprise at a time.</span>
        </div>
      </div>
    </footer>
  );
}
