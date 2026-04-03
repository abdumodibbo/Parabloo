interface FollowButtonProps {
  isFollowing: boolean;
  followLabel: string;
  followingLabel: string;
  onClick: () => void;
}

export function FollowButton({ isFollowing, followLabel, followingLabel, onClick }: FollowButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`rounded-2xl px-4 py-2.5 text-sm font-medium transition ${
        isFollowing
          ? "border border-emerald-500/20 bg-emerald-500/10 text-emerald-100 hover:opacity-90"
          : "border border-white/10 bg-white/5 text-neutral-200 hover:border-white/20 hover:bg-white/10"
      }`}
    >
      {isFollowing ? followingLabel : followLabel}
    </button>
  );
}
