import type { ReactNode } from "react";
import { Bell, Bookmark, Compass, Home, PenSquare, Search, User } from "lucide-react";
import { Link, NavLink } from "react-router";
import type { CurrentPage } from "../types/parabloo";
import { getPathForPage } from "../utils/routes";

interface AppShellProps {
  children: ReactNode;
  unreadActivityCount?: number;
}

export function AppShell({ children, unreadActivityCount = 0 }: AppShellProps) {
  const navItems: Array<{ page: Exclude<CurrentPage, "post" | "onboarding">; label: string; icon: typeof Home }> = [
    { page: "home", label: "Home", icon: Home },
    { page: "feed", label: "Explore", icon: Compass },
    { page: "search", label: "Search", icon: Search },
    { page: "activity", label: "Activity", icon: Bell },
    { page: "saved", label: "Saved", icon: Bookmark },
    { page: "profile", label: "Profile", icon: User },
    { page: "create", label: "Create", icon: PenSquare },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link to={getPathForPage("home")} className="flex items-center gap-3 text-left">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-lg font-semibold text-emerald-300">
              P
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight">Parabloo</div>
              <div className="text-xs text-neutral-400">Finance ideas, structured</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => {
              return (
                <NavLink
                  key={item.page}
                  to={getPathForPage(item.page)}
                  end={item.page === "home"}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-2 text-sm transition ${
                      isActive ? "bg-white/10 text-white" : "text-neutral-300 hover:bg-white/5 hover:text-white"
                    }`
                  }
                >
                  <span>{item.label}</span>
                  {item.page === "activity" && unreadActivityCount > 0 && (
                    <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-emerald-400 px-1.5 py-0.5 text-xs font-semibold text-neutral-950">
                      {unreadActivityCount}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to={getPathForPage("onboarding")}
              className="hidden rounded-xl border border-white/10 px-4 py-2 text-sm text-neutral-200 transition hover:border-white/20 hover:bg-white/5 sm:block"
            >
              Early access
            </Link>
            <Link
              to={getPathForPage("create")}
              className="rounded-xl bg-emerald-400 px-4 py-2 text-sm font-medium text-neutral-950 transition hover:opacity-90"
            >
              Start Writing
            </Link>
          </div>
        </div>

        <div className="border-t border-white/5 lg:hidden">
          <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.page}
                  to={getPathForPage(item.page)}
                  end={item.page === "home"}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm whitespace-nowrap transition ${
                      isActive ? "bg-white/10 text-white" : "text-neutral-300 hover:bg-white/5 hover:text-white"
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                  {item.page === "activity" && unreadActivityCount > 0 && (
                    <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-emerald-400 px-1.5 py-0.5 text-xs font-semibold text-neutral-950">
                      {unreadActivityCount}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </div>
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}
