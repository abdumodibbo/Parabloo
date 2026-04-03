import type { CurrentPage } from "../types/parabloo";

type RoutedPage = Exclude<CurrentPage, "post">;

const pagePathMap: Record<RoutedPage, string> = {
  home: "/",
  feed: "/explore",
  saved: "/saved",
  profile: "/profile",
  create: "/create",
  onboarding: "/onboarding",
};

export function getPathForPage(page: RoutedPage): string {
  return pagePathMap[page];
}

export function getPostPath(id: number | string): string {
  return `/post/${id}`;
}

export function getCurrentPageFromPath(pathname: string): CurrentPage {
  if (pathname.startsWith("/post/")) return "post";
  if (pathname === "/explore") return "feed";
  if (pathname === "/saved") return "saved";
  if (pathname === "/profile") return "profile";
  if (pathname === "/create") return "create";
  if (pathname === "/onboarding") return "onboarding";
  return "home";
}
