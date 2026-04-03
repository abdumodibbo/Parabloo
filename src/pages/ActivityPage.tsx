import { useEffect } from "react";
import { Bell, Heart, MessageSquare, UserPlus } from "lucide-react";
import type { ActivityItem } from "../types/parabloo";

interface ActivityPageProps {
  activities: ActivityItem[];
  onMarkActivitiesRead: (activityIds: number[]) => void;
}

function getActivityIcon(type: ActivityItem["type"]) {
  if (type === "comment") {
    return MessageSquare;
  }

  if (type === "like") {
    return Heart;
  }

  return UserPlus;
}

function getActivityLabel(activity: ActivityItem) {
  if (activity.type === "comment") {
    return "New comment";
  }

  if (activity.type === "like") {
    return "New like";
  }

  return "New follow";
}

function getActivityDescription(activity: ActivityItem) {
  if (activity.type === "comment") {
    return activity.postTitle ? `New comment on "${activity.postTitle}"` : "New comment on one of your posts";
  }

  if (activity.type === "like") {
    return activity.postTitle ? `New like on "${activity.postTitle}"` : "New like on one of your posts";
  }

  if (activity.authorName && activity.authorUsername) {
    return `New follow on ${activity.authorName}'s profile (${activity.authorUsername})`;
  }

  return "New follow on your author profile";
}

export function ActivityPage({ activities, onMarkActivitiesRead }: ActivityPageProps) {
  const orderedActivities = [...activities].sort((left, right) => right.createdAtMs - left.createdAtMs);
  const unreadActivityIds = orderedActivities.filter((activity) => !activity.isRead).map((activity) => activity.id);

  useEffect(() => {
    if (unreadActivityIds.length > 0) {
      onMarkActivitiesRead(unreadActivityIds);
    }
  }, [onMarkActivitiesRead, unreadActivityIds]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-8 lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-emerald-300">Activity</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">Keep up with the local activity around your Parabloo posts.</h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-300">
              This feed captures comments, likes, and author-profile follows recorded in this browser as you use the app.
            </p>
            <p className="mt-3 text-sm text-neutral-400">
              Opening this page marks visible activity as read.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-sm">
            <div className="rounded-[28px] border border-emerald-500/20 bg-emerald-500/10 px-5 py-4 text-emerald-100">
              {orderedActivities.length} activity item{orderedActivities.length === 1 ? "" : "s"}
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 px-5 py-4 text-neutral-300">
              {unreadActivityIds.length} unread
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1fr)_320px]">
        <section className="space-y-4">
          {orderedActivities.length > 0 ? (
            orderedActivities.map((activity) => {
              const Icon = getActivityIcon(activity.type);

              return (
                <article
                  key={activity.id}
                  className={`rounded-[28px] border p-6 transition ${
                    activity.isRead
                      ? "border-white/10 bg-neutral-900"
                      : "border-emerald-500/20 bg-emerald-500/[0.08]"
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl text-emerald-300 ${
                          activity.isRead ? "border border-white/10 bg-white/5" : "border border-emerald-500/30 bg-emerald-500/10"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div
                          className={`inline-flex rounded-full px-3 py-1 text-xs uppercase tracking-[0.18em] ${
                            activity.isRead
                              ? "border border-white/10 text-neutral-400"
                              : "border border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                          }`}
                        >
                          {getActivityLabel(activity)}
                        </div>
                        <h2 className="mt-3 text-lg font-semibold text-white">{getActivityDescription(activity)}</h2>
                        <p className="mt-2 text-sm text-neutral-400">{activity.createdAt}</p>
                        {!activity.isRead && <p className="mt-2 text-xs uppercase tracking-[0.18em] text-emerald-300">Unread</p>}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="rounded-[28px] border border-dashed border-white/10 bg-white/[0.03] p-10 text-center">
              <Bell className="mx-auto h-10 w-10 text-neutral-500" />
              <div className="mt-4 text-lg font-medium text-white">No activity yet.</div>
              <p className="mt-2 text-sm text-neutral-400">
                Activity will appear here when your posts receive new comments or likes, or when your author profile is followed locally.
              </p>
            </div>
          )}
        </section>

        <aside className="space-y-4">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">What gets logged</div>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-neutral-400">
              <li>New comments added to your own posts</li>
              <li>New likes added to your own posts</li>
              <li>New follows on your public author profile</li>
            </ul>
          </div>

          <div className="rounded-[28px] border border-emerald-500/20 bg-emerald-500/10 p-6">
            <div className="text-sm font-medium text-emerald-200">Local prototype note</div>
            <p className="mt-3 text-sm leading-6 text-neutral-200">
              Activity is stored locally in this browser for now, so refreshing keeps it, but a different browser will have its own separate feed.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
