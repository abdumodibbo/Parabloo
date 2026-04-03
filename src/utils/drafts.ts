import type { PublishInput } from "../types/parabloo";
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from "./storage";

export function getDraftStorageKey(postId?: number | null): string {
  return postId == null ? "parabloo.drafts.new" : `parabloo.drafts.post.${postId}`;
}

export function areDraftsEqual(left: PublishInput, right: PublishInput): boolean {
  return (
    left.title === right.title &&
    left.type === right.type &&
    left.topic === right.topic &&
    left.body === right.body
  );
}

export function loadDraft(key: string): PublishInput | null {
  return getLocalStorageItem<PublishInput>(key);
}

export function clearDraft(key: string) {
  removeLocalStorageItem(key);
}

export function persistDraft(key: string, draft: PublishInput, baseDraft: PublishInput) {
  if (areDraftsEqual(draft, baseDraft)) {
    clearDraft(key);
    return;
  }

  setLocalStorageItem(key, draft);
}
