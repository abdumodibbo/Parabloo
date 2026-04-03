import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
      <div className="rounded-[36px] border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-8 sm:p-10 lg:p-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300">
            404
          </div>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            That Parabloo page could not be found.
          </h1>
          <p className="mt-4 text-sm leading-6 text-neutral-400 sm:text-base">
            The route may be wrong, the page may have moved, or the post you tried to open may no longer exist.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-medium text-neutral-950 transition hover:opacity-90"
            >
              Go home
            </Link>
            <Link
              to="/explore"
              className="rounded-2xl border border-white/10 px-5 py-3 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/5"
            >
              Explore posts
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
