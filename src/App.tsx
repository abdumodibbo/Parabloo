import { Route, Routes, useNavigate, useParams } from "react-router";
import { AppShell } from "./components/AppShell";
import { currentUser, starterPosts } from "./data/parablooData";
import { CreatePage } from "./pages/CreatePage";
import { FeedPage } from "./pages/FeedPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { PostPage } from "./pages/PostPage";
import { ProfilePage } from "./pages/ProfilePage";
import { SavedPage } from "./pages/SavedPage";
import type { CurrentPage, Post, PublishInput } from "./types/parabloo";
import { getPathForPage, getPostPath } from "./utils/routes";
import { useLocalStorageState } from "./utils/storage";
import { makePreview, runSmokeTests } from "./utils/text";

runSmokeTests();

interface PostRouteProps {
  posts: Post[];
  savedIds: number[];
  likedIds: number[];
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
}

function PostRoute({ posts, savedIds, likedIds, onToggleSave, onToggleLike }: PostRouteProps) {
  const params = useParams();
  const postId = Number(params.id);
  const selectedPost = posts.find((post) => post.id === postId) || null;

  if (!Number.isInteger(postId) || !selectedPost) {
    return <NotFoundPage />;
  }

  const selectedPostId = selectedPost?.id ?? postId;
  const relatedPosts = posts.filter((post) => post.id !== selectedPostId).slice(0, 3);

  return (
    <PostPage
      post={selectedPost}
      relatedPosts={relatedPosts}
      savedIds={savedIds}
      likedIds={likedIds}
      onToggleSave={onToggleSave}
      onToggleLike={onToggleLike}
    />
  );
}

export default function ParablooPrototype() {
  const [posts, setPosts] = useLocalStorageState("parabloo.posts", starterPosts);
  const [savedIds, setSavedIds] = useLocalStorageState("parabloo.savedIds", [2, 7]);
  const [likedIds, setLikedIds] = useLocalStorageState("parabloo.likedIds", [1, 4]);
  const [selectedInterests, setSelectedInterests] = useLocalStorageState("parabloo.selectedInterests", ["Macroeconomics", "FX", "Policy"]);
  const navigate = useNavigate();

  const setCurrentPage = (page: CurrentPage) => {
    if (page === "post") {
      navigate(getPostPath(posts[0]?.id ?? 1));
      return;
    }

    navigate(getPathForPage(page));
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
    navigate(getPostPath(newId));
  };

  const savedPosts = posts.filter((post) => savedIds.includes(post.id));
  const currentUserPosts = posts.filter((post) => post.username === currentUser.username);

  return (
    <AppShell>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              posts={posts}
              onToggleSave={toggleSave}
              onToggleLike={toggleLike}
              savedIds={savedIds}
              likedIds={likedIds}
              setCurrentPage={setCurrentPage}
            />
          }
        />
        <Route
          path="/explore"
          element={
            <FeedPage
              posts={posts}
              savedIds={savedIds}
              likedIds={likedIds}
              onToggleSave={toggleSave}
              onToggleLike={toggleLike}
              setCurrentPage={setCurrentPage}
            />
          }
        />
        <Route
          path="/saved"
          element={
            <SavedPage
              savedPosts={savedPosts}
              likedIds={likedIds}
              savedIds={savedIds}
              onToggleSave={toggleSave}
              onToggleLike={toggleLike}
              setCurrentPage={setCurrentPage}
            />
          }
        />
        <Route
          path="/profile"
          element={
            <ProfilePage
              currentUserPosts={currentUserPosts}
              savedCount={savedIds.length}
              likedCount={likedIds.length}
              setCurrentPage={setCurrentPage}
            />
          }
        />
        <Route path="/create" element={<CreatePage onPublish={publishPost} />} />
        <Route
          path="/post/:id"
          element={
            <PostRoute
              posts={posts}
              savedIds={savedIds}
              likedIds={likedIds}
              onToggleSave={toggleSave}
              onToggleLike={toggleLike}
            />
          }
        />
        <Route
          path="/onboarding"
          element={
            <OnboardingPage
              selectedInterests={selectedInterests}
              setSelectedInterests={setSelectedInterests}
              setCurrentPage={setCurrentPage}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AppShell>
  );
}
