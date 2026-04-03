import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { Check, Share2 } from "lucide-react";
import { getPostPath } from "../utils/routes";

interface ShareButtonProps {
  postId: number;
}

async function copyToClipboard(text: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  if (typeof document === "undefined") {
    throw new Error("Clipboard is not available");
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

export function ShareButton({ postId }: ShareButtonProps) {
  const location = useLocation();
  const [status, setStatus] = useState<"idle" | "copied">("idle");

  useEffect(() => {
    if (status !== "copied") {
      return;
    }

    const timeoutId = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timeoutId);
  }, [status]);

  const handleShare = async () => {
    const postPath = getPostPath(postId);
    const shareUrl =
      typeof window === "undefined"
        ? postPath
        : location.pathname === postPath
          ? window.location.href
          : new URL(postPath, window.location.origin).toString();

    try {
      await copyToClipboard(shareUrl);
      setStatus("copied");
    } catch {
      setStatus("idle");
    }
  };

  return (
    <button
      onClick={handleShare}
      className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 transition ${
        status === "copied"
          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-100"
          : "border-white/10 text-neutral-200 hover:bg-white/5"
      }`}
    >
      {status === "copied" ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
      {status === "copied" ? "Link copied" : "Share"}
    </button>
  );
}
