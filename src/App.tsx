import { type ReactNode, useState } from "react";
import { AppShell } from "./components/AppShell";
import { currentUser, starterPosts } from "./data/parablooData";
import { CreatePage } from "./pages/CreatePage";
import { FeedPage } from "./pages/FeedPage";
import { HomePage } from "./pages/HomePage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { PostPage } from "./pages/PostPage";
import { ProfilePage } from "./pages/ProfilePage";
import { SavedPage } from "./pages/SavedPage";
import type { CurrentPage, PublishInput } from "./types/parabloo";
import { makePreview, runSmokeTests } from "./utils/text";

runSmokeTests();

export default function ParablooPrototype() {
  const [currentPage, setCurrentPage] = useState<CurrentPage>("home");
  const [posts, setPosts] = useState(starterPosts);
  const [selectedPostId, setSelectedPostId] = useState(starterPosts[0].id);
  const [savedIds, setSavedIds] = useState([2, 7]);
  const [likedIds, setLikedIds] = useState([1, 4]);
  const [selectedInterests, setSelectedInterests] = useState(["Macroeconomics", "FX", "Policy"]);

  const openPost = (id: number) => {
    setSelectedPostId(id);
    setCurrentPage("post");
  };

  const toggleSave = (id: number) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleLike = (id: number) => {
    const liked = likedIds.includes(id);
    setLikedIds((prev) => (liked ? prev.filter((item) => item !== id) : [...prev, id]));
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? { ...post, reactions: liked ? Math.max(post.reactions - 1, 0) : post.reactions + 1 }
          : post
      )
    );
  };

  const publishPost = ({ title, type, topic, body }: PublishInput) => {
    const newId = Math.max(...posts.map((post) => post.id)) + 1;
    const cleanedBody = body.trim();
    const preview = makePreview(cleanedBody, 145);
    const newPost = {
      id: newId,
      type,
      topic,
      title: title.trim() || "Untitled post",
      preview,
      author: currentUser.name,
      username: currentUser.username,
      body: cleanedBody || "Draft body",
      reactions: 0,
      createdAt: "Just now",
    };

    setPosts((prev) => [newPost, ...prev]);
    setSelectedPostId(newId);
    setCurrentPage("post");
  };

  const selectedPost = posts.find((post) => post.id === selectedPostId) || posts[0];
  const relatedPosts = posts.filter((post) => post.id !== selectedPostId).slice(0, 3);
  const savedPosts = posts.filter((post) => savedIds.includes(post.id));
  const currentUserPosts = posts.filter((post) => post.username === currentUser.username);

  let content: ReactNode = null;

  switch (currentPage) {
    case "home":
      content = (
        <HomePage
          posts={posts}
          onOpenPost={openPost}
          onToggleSave={toggleSave}
          onToggleLike={toggleLike}
          savedIds={savedIds}
          likedIds={likedIds}
          setCurrentPage={setCurrentPage}
        />
      );
      break;
    case "feed":
      content = (
        <FeedPage
          posts={posts}
          savedIds={savedIds}
          likedIds={likedIds}
          onOpenPost={openPost}
          onToggleSave={toggleSave}
          onToggleLike={toggleLike}
          setCurrentPage={setCurrentPage}
        />
      );
      break;
    case "post":
      content = (
        <PostPage
          post={selectedPost}
          relatedPosts={relatedPosts}
          savedIds={savedIds}
          likedIds={likedIds}
          onOpenPost={openPost}
          onToggleSave={toggleSave}
          onToggleLike={toggleLike}
          setCurrentPage={setCurrentPage}
        />
      );
      break;
    case "saved":
      content = (
        <SavedPage
          savedPosts={savedPosts}
          onOpenPost={openPost}
          likedIds={likedIds}
          savedIds={savedIds}
          onToggleSave={toggleSave}
          onToggleLike={toggleLike}
          setCurrentPage={setCurrentPage}
        />
      );
      break;
    case "profile":
      content = (
        <ProfilePage
          currentUserPosts={currentUserPosts}
          savedCount={savedIds.length}
          likedCount={likedIds.length}
          onOpenPost={openPost}
          setCurrentPage={setCurrentPage}
        />
      );
      break;
    case "create":
      content = <CreatePage onPublish={publishPost} />;
      break;
    case "onboarding":
      content = (
        <OnboardingPage
          selectedInterests={selectedInterests}
          setSelectedInterests={setSelectedInterests}
          setCurrentPage={setCurrentPage}
        />
      );
      break;
    default:
      content = null;
  }

  return <AppShell currentPage={currentPage} setCurrentPage={setCurrentPage}>{content}</AppShell>;
}
