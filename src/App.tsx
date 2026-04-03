import { Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router";
import { AppShell } from "./components/AppShell";
import { currentUser, starterPosts } from "./data/parablooData";
import { CreatePage } from "./pages/CreatePage";
import { FeedPage } from "./pages/FeedPage";
import { HomePage } from "./pages/HomePage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { PostPage } from "./pages/PostPage";
import { ProfilePage } from "./pages/ProfilePage";
import { SavedPage } from "./pages/SavedPage";
import type { CurrentPage, Post, PublishInput } from "./types/parabloo";
import { getCurrentPageFromPath, getPathForPage, getPostPath } from "./utils/routes";
import { useLocalStorageState } from "./utils/storage";
import { makePreview, runSmokeTests } from "./utils/text";

runSmokeTests();

interface PostRouteProps {
  posts: Post[];
  savedIds: number[];
  likedIds: number[];
  onOpenPost: (id: number) => void;
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
  setCurrentPage: (page: CurrentPage) => void;
}

function PostRoute({ posts, savedIds, likedIds, onOpenPost, onToggleSave, onToggleLike, setCurrentPage }: PostRouteProps) {
  const params = useParams();
  const postId = Number(params.id);
  const selectedPost = posts.find((post) => post.id === postId) || posts[0] || null;
  const selectedPostId = selectedPost?.id ?? postId;
  const relatedPosts = posts.filter((post) => post.id !== selectedPostId).slice(0, 3);

  return (
    <PostPage
      post={selectedPost}
      relatedPosts={relatedPosts}
      savedIds={savedIds}
      likedIds={likedIds}
      onOpenPost={onOpenPost}
      onToggleSave={onToggleSave}
      onToggleLike={onToggleLike}
      setCurrentPage={setCurrentPage}
    />
  );
}

export default function ParablooPrototype() {
  const [posts, setPosts] = useLocalStorageState("parabloo.posts", starterPosts);
  const [savedIds, setSavedIds] = useLocalStorageState("parabloo.savedIds", [2, 7]);
  const [likedIds, setLikedIds] = useLocalStorageState("parabloo.likedIds", [1, 4]);
  const [selectedInterests, setSelectedInterests] = useLocalStorageState("parabloo.selectedInterests", ["Macroeconomics", "FX", "Policy"]);
  const navigate = useNavigate();
  const location = useLocation();
  const currentPage = getCurrentPageFromPath(location.pathname);

  const openPost = (id: number) => {
    navigate(getPostPath(id));
  };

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
    <AppShell currentPage={currentPage} setCurrentPage={setCurrentPage}>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              posts={posts}
              onOpenPost={openPost}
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
              onOpenPost={openPost}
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
              onOpenPost={openPost}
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
              onOpenPost={openPost}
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
              onOpenPost={openPost}
              onToggleSave={toggleSave}
              onToggleLike={toggleLike}
              setCurrentPage={setCurrentPage}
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
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}
