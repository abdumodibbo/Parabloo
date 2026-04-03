import type { ReactNode } from "react";
import { Bookmark, Compass, Home, PenSquare, User } from "lucide-react";
import type { CurrentPage } from "../types/parabloo";

interface AppShellProps {
  currentPage: CurrentPage;
  setCurrentPage: (page: CurrentPage) => void;
  children: ReactNode;
}

export function AppShell({ currentPage, setCurrentPage, children }: AppShellProps) {
  const navItems: Array<{ key: CurrentPage; label: string; icon: typeof Home }> = [
    { key: "home", label: "Home", icon: Home },
    { key: "feed", label: "Explore", icon: Compass },
    { key: "saved", label: "Saved", icon: Bookmark },
    { key: "profile", label: "Profile", icon: User },
    { key: "create", label: "Create", icon: PenSquare },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <button className="flex items-center gap-3 text-left" onClick={() => setCurrentPage("home")}>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-lg font-semibold text-emerald-300">
              P
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight">Parabloo</div>
              <div className="text-xs text-neutral-400">Finance ideas, structured</div>
            </div>
          </button>

          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => {
              const active = currentPage === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => setCurrentPage(item.key)}
                  className={`rounded-xl px-4 py-2 text-sm transition ${
                    active ? "bg-white/10 text-white" : "text-neutral-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentPage("onboarding")}
              className="hidden rounded-xl border border-white/10 px-4 py-2 text-sm text-neutral-200 transition hover:border-white/20 hover:bg-white/5 sm:block"
            >
              Early access
            </button>
            <button
              onClick={() => setCurrentPage("create")}
              className="rounded-xl bg-emerald-400 px-4 py-2 text-sm font-medium text-neutral-950 transition hover:opacity-90"
            >
              Start Writing
            </button>
          </div>
        </div>

        <div className="border-t border-white/5 lg:hidden">
          <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = currentPage === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => setCurrentPage(item.key)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm whitespace-nowrap transition ${
                    active ? "bg-white/10 text-white" : "text-neutral-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" /> {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}
