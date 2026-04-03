import { contentTypes, topics } from "../data/parablooData";
import type { Post } from "../types/parabloo";

export interface PostSearchFilters {
  query: string;
  topic: string;
  type: string;
}

function normalizeField(value: string): string {
  return value.trim().toLowerCase();
}

export function getValidTopicFilter(value: string | null): string {
  if (!value) {
    return "All";
  }

  return topics.find((topic) => normalizeField(topic) === normalizeField(value)) ?? "All";
}

export function getValidContentTypeFilter(value: string | null): string {
  if (!value) {
    return "All";
  }

  return contentTypes.find((contentType) => normalizeField(contentType) === normalizeField(value)) ?? "All";
}

export function searchPosts(posts: Post[], filters: PostSearchFilters): Post[] {
  const normalizedQuery = normalizeField(filters.query);

  return posts.filter((post) => {
    const matchesQuery =
      normalizedQuery === "" ||
      [post.title, post.preview, post.author, post.topic].some((field) =>
        normalizeField(field).includes(normalizedQuery)
      );
    const matchesTopic = filters.topic === "All" || post.topic === filters.topic;
    const matchesType = filters.type === "All" || post.type === filters.type;

    return matchesQuery && matchesTopic && matchesType;
  });
}
