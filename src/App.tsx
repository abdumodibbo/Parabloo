import { Route, Routes, useLocation, useNavigate, useParams } from "react-router";
import { AppShell } from "./components/AppShell";
import { currentUser, starterPosts } from "./data/parablooData";
import { CreatePage } from "./pages/CreatePage";
import { FeedPage } from "./pages/FeedPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { PreferencesPage } from "./pages/PreferencesPage";
import { PostPage } from "./pages/PostPage";
import { ProfilePage } from "./pages/ProfilePage";
import { SavedPage } from "./pages/SavedPage";
import { TopicPage } from "./pages/TopicPage";
import { getTopicDefinitionBySlug } from "./data/topicMetadata";
import type { CommentsByPost, CurrentPage, Post, PublishInput } from "./types/parabloo";
import { getBackPath, getPathForPage, getPostPath } from "./utils/routes";
import { useLocalStorageState } from "./utils/storage";
import { makePreview, runSmokeTests } from "./utils/text";

runSmokeTests();

interface PostRouteProps {
  posts: Post[];
  commentsByPost: CommentsByPost;
  savedIds: number[];
  likedIds: number[];
  onAddComment: (postId: number, body: string) => void;
  onDeletePost: (id: number, fallbackPath?: string) => void;
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
}

interface TopicRouteProps {
  posts: Post[];
  savedIds: number[];
  likedIds: number[];
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
}

function PostRoute({
  posts,
  commentsByPost,
  savedIds,
  likedIds,
  onAddComment,
  onDeletePost,
  onToggleSave,
  onToggleLike,
}: PostRouteProps) {
  const location = useLocation();
  const params = useParams();
  const postId = Number(params.id);
  const selectedPost = posts.find((post) => post.id === postId) || null;

  if (!Number.isInteger(postId) || !selectedPost) {
    return <NotFoundPage />;
  }

  const selectedPostId = selectedPost?.id ?? postId;
  const relatedPosts = posts.filter((post) => post.id !== selectedPostId).slice(0, 3);
  const deleteFallbackPath = getBackPath(location.state, "/profile");

  return (
    <PostPage
      post={selectedPost}
      relatedPosts={relatedPosts}
      comments={commentsByPost[selectedPost.id] ?? []}
      savedIds={savedIds}
      likedIds={likedIds}
      isOwnedByCurrentUser={selectedPost.username === currentUser.username}
      deleteFallbackPath={deleteFallbackPath}
      onAddComment={onAddComment}
      onDeletePost={onDeletePost}
      onToggleSave={onToggleSave}
      onToggleLike={onToggleLike}
    />
  );
}

function TopicRoute({ posts, savedIds, likedIds, onToggleSave, onToggleLike }: TopicRouteProps) {
  const params = useParams();
  const slug = params.slug ?? "";
  const topicDefinition = getTopicDefinitionBySlug(slug);

  if (!topicDefinition) {
    return <NotFoundPage />;
  }

  const topicPosts = posts.filter((post) => post.topic === topicDefinition.name);

  return (
    <TopicPage
      topicDefinition={topicDefinition}
      posts={topicPosts}
      savedIds={savedIds}
      likedIds={likedIds}
      onToggleSave={onToggleSave}
      onToggleLike={onToggleLike}
    />
  );
}

export default function ParablooPrototype() {
  const [posts, setPosts] = useLocalStorageState("parabloo.posts", starterPosts);
  const [commentsByPost, setCommentsByPost] = useLocalStorageState<CommentsByPost>("parabloo.comments", {});
  const [savedIds, setSavedIds] = useLocalStorageState("parabloo.savedIds", [2, 7]);
  const [likedIds, setLikedIds] = useLocalStorageState("parabloo.likedIds", [1, 4]);
  const [selectedInterests, setSelectedInterests] = useLocalStorageState("parabloo.selectedInterests", ["Macroeconomics", "FX", "Policy"]);
  const location = useLocation();
  const navigate = useNavigate();
  const editParam = location.pathname === "/create" ? new URLSearchParams(location.search).get("edit") : null;
  const editingPostId = editParam ? Number(editParam) : NaN;
  const editingPost =
    editParam && Number.isInteger(editingPostId)
      ? posts.find((post) => post.id === editingPostId && post.username === currentUser.username) ?? null
      : null;
  const hasEditIntent = editParam !== null;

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

  const submitPost = ({ title, type, topic, body }: PublishInput) => {
    const cleanedBody = body.trim();
    const nextTitle = title.trim() || "Untitled post";
    const nextBody = cleanedBody || "Draft body";
    const preview = makePreview(nextBody, 145);

    if (editingPost) {
      setPosts((prev) =>
        prev.map((post) =>
          post.id === editingPost.id
            ? {
                ...post,
                type,
                topic,
                title: nextTitle,
                preview,
                body: nextBody,
              }
            : post
        )
      );
      return editingPost.id;
    }

    const newId = Math.max(...posts.map((post) => post.id)) + 1;
    const newPost = {
      id: newId,
      type,
      topic,
      title: nextTitle,
      preview,
      author: currentUser.name,
      username: currentUser.username,
      body: nextBody,
      reactions: 0,
      createdAt: "Just now",
    };

    setPosts((prev) => [newPost, ...prev]);
    return newId;
  };

  const deleteOwnedPost = (id: number, fallbackPath = "/profile") => {
    const ownedPost = posts.find((post) => post.id === id && post.username === currentUser.username);

    if (!ownedPost) {
      return;
    }

    const confirmed = window.confirm(`Delete "${ownedPost.title}"? This action cannot be undone.`);

    if (!confirmed) {
      return;
    }

    setPosts((prev) => prev.filter((post) => post.id !== id));
    setSavedIds((prev) => prev.filter((savedId) => savedId !== id));
    setLikedIds((prev) => prev.filter((likedId) => likedId !== id));
    setCommentsByPost((prev) => {
      const nextComments = { ...prev };
      delete nextComments[id];
      return nextComments;
    });

    if (location.pathname === getPostPath(id)) {
      navigate(fallbackPath, { replace: true });
    }
  };

  const addComment = (postId: number, body: string) => {
    const trimmedBody = body.trim();

    if (trimmedBody === "") {
      return;
    }

    const createdAt = new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date());

    setCommentsByPost((prev) => {
      const postComments = prev[postId] ?? [];
      const nextCommentId = postComments.length > 0 ? Math.max(...postComments.map((comment) => comment.id)) + 1 : 1;

      return {
        ...prev,
        [postId]: [
          ...postComments,
          {
            id: nextCommentId,
            author: currentUser.name,
            username: currentUser.username,
            body: trimmedBody,
            createdAt,
          },
        ],
      };
    });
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
              selectedInterests={selectedInterests}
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
              selectedInterests={selectedInterests}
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
              onDeletePost={deleteOwnedPost}
            />
          }
        />
        <Route
          path="/preferences"
          element={
            <PreferencesPage
              selectedInterests={selectedInterests}
              setSelectedInterests={setSelectedInterests}
            />
          }
        />
        <Route
          path="/create"
          element={
            hasEditIntent && !editingPost ? (
              <NotFoundPage />
            ) : (
              <CreatePage key={editingPost?.id ?? "new"} initialPost={editingPost} onSubmit={submitPost} />
            )
          }
        />
        <Route
          path="/post/:id"
          element={
            <PostRoute
              posts={posts}
              commentsByPost={commentsByPost}
              savedIds={savedIds}
              likedIds={likedIds}
              onAddComment={addComment}
              onDeletePost={deleteOwnedPost}
              onToggleSave={toggleSave}
              onToggleLike={toggleLike}
            />
          }
        />
        <Route
          path="/topic/:slug"
          element={
            <TopicRoute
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
