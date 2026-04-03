export type CurrentPage = "home" | "feed" | "search" | "saved" | "profile" | "dashboard" | "activity" | "preferences" | "create" | "post" | "onboarding";
export type QuestActionKey = "thesis" | "structure" | "counter" | "evidence" | "missing";
export type ActivityType = "comment" | "like" | "follow";

export interface CurrentUser {
  name: string;
  username: string;
  bio: string;
  role: string;
}

export interface Post {
  id: number;
  type: string;
  topic: string;
  title: string;
  preview: string;
  author: string;
  username: string;
  body: string;
  reactions: number;
  createdAt: string;
}

export interface Comment {
  id: number;
  author: string;
  username: string;
  body: string;
  createdAt: string;
}

export interface ActivityItem {
  id: number;
  type: ActivityType;
  createdAt: string;
  createdAtMs: number;
  isRead: boolean;
  postTitle?: string;
  authorName?: string;
  authorUsername?: string;
}

export type CommentsByPost = Record<number, Comment[]>;
export type FollowedTopics = string[];
export type FollowedAuthors = string[];
export type ActivityFeed = ActivityItem[];

export interface QuestAction {
  label: string;
  title: string;
  text: string;
}

export interface PublishInput {
  title: string;
  type: string;
  topic: string;
  body: string;
}
