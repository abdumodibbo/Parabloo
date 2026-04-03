import { Route, Routes, useLocation, useNavigate, useParams } from "react-router";
import { AppShell } from "./components/AppShell";
import { currentUser, starterPosts } from "./data/parablooData";
import { AuthorProfilePage } from "./pages/AuthorProfilePage";
import { ActivityPage } from "./pages/ActivityPage";
import { CreatePage } from "./pages/CreatePage";
import { DashboardPage } from "./pages/DashboardPage";
import { FeedPage } from "./pages/FeedPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { PreferencesPage } from "./pages/PreferencesPage";
import { PostPage } from "./pages/PostPage";
import { ProfilePage } from "./pages/ProfilePage";
import { SavedPage } from "./pages/SavedPage";
import { SearchPage } from "./pages/SearchPage";
import { TopicPage } from "./pages/TopicPage";
import { getTopicDefinitionBySlug } from "./data/topicMetadata";
import type { ActivityFeed, ActivityType, CommentsByPost, CurrentPage, FollowedAuthors, FollowedTopics, Post, PublishInput } from "./types/parabloo";
import { getBackPath, getPathForPage, getPostPath, normalizeUsername } from "./utils/routes";
import { useLocalStorageState } from "./utils/storage";
import { makePreview, runSmokeTests } from "./utils/text";

runSmokeTests();

interface PostRouteProps {
  posts: Post[];
  commentsByPost: CommentsByPost;
  followedTopics: FollowedTopics;
  followedAuthors: FollowedAuthors;
  savedIds: number[];
  likedIds: number[];
  onAddComment: (postId: number, body: string) => void;
  onDeletePost: (id: number, fallbackPath?: string) => void;
  onToggleAuthorFollow: (username: string) => void;
  onToggleTopicFollow: (topic: string) => void;
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
}

interface TopicRouteProps {
  posts: Post[];
  followedTopics: FollowedTopics;
  savedIds: number[];
  likedIds: number[];
  onToggleTopicFollow: (topic: string) => void;
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
}

interface AuthorRouteProps {
  posts: Post[];
  followedAuthors: FollowedAuthors;
  savedIds: number[];
  likedIds: number[];
  onToggleAuthorFollow: (username: string) => void;
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
}

function PostRoute({
  posts,
  commentsByPost,
  followedTopics,
  followedAuthors,
  savedIds,
  likedIds,
  onAddComment,
  onDeletePost,
  onToggleAuthorFollow,
  onToggleTopicFollow,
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
      isFollowingAuthor={followedAuthors.includes(selectedPost.username)}
      isFollowingTopic={followedTopics.includes(selectedPost.topic)}
      deleteFallbackPath={deleteFallbackPath}
      onAddComment={onAddComment}
      onDeletePost={onDeletePost}
      onToggleAuthorFollow={onToggleAuthorFollow}
      onToggleTopicFollow={onToggleTopicFollow}
      onToggleSave={onToggleSave}
      onToggleLike={onToggleLike}
    />
  );
}

function TopicRoute({ posts, followedTopics, savedIds, likedIds, onToggleTopicFollow, onToggleSave, onToggleLike }: TopicRouteProps) {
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
      isFollowingTopic={followedTopics.includes(topicDefinition.name)}
      savedIds={savedIds}
      likedIds={likedIds}
      onToggleTopicFollow={onToggleTopicFollow}
      onToggleSave={onToggleSave}
      onToggleLike={onToggleLike}
    />
  );
}

function AuthorRoute({
  posts,
  followedAuthors,
  savedIds,
  likedIds,
  onToggleAuthorFollow,
  onToggleSave,
  onToggleLike,
}: AuthorRouteProps) {
  const params = useParams();
  const authorParam = params.username ?? "";
  const authorPosts = posts.filter((post) => normalizeUsername(post.username) === authorParam.toLowerCase());
  const author = authorPosts[0] ?? null;

  if (!author) {
    return <NotFoundPage />;
  }

  return (
    <AuthorProfilePage
      authorName={author.author}
      authorUsername={author.username}
      authorPosts={authorPosts}
      savedIds={savedIds}
      likedIds={likedIds}
      isCurrentUser={author.username === currentUser.username}
      isFollowingAuthor={followedAuthors.includes(author.username)}
      onToggleAuthorFollow={onToggleAuthorFollow}
      onToggleSave={onToggleSave}
      onToggleLike={onToggleLike}
    />
  );
}

export default function ParablooPrototype() {
  const [posts, setPosts] = useLocalStorageState("parabloo.posts", starterPosts);
  const [commentsByPost, setCommentsByPost] = useLocalStorageState<CommentsByPost>("parabloo.comments", {});
  const [activities, setActivities] = useLocalStorageState<ActivityFeed>("parabloo.activity", []);
  const [followedTopics, setFollowedTopics] = useLocalStorageState<FollowedTopics>("parabloo.followedTopics", []);
  const [followedAuthors, setFollowedAuthors] = useLocalStorageState<FollowedAuthors>("parabloo.followedAuthors", []);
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

  const addActivity = (type: ActivityType, options: { postTitle?: string; authorName?: string; authorUsername?: string } = {}) => {
    const createdAtMs = Date.now();
    const createdAt = new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(createdAtMs);

    setActivities((prev) => [
      {
        id: prev.length > 0 ? Math.max(...prev.map((activity) => activity.id)) + 1 : 1,
        type,
        createdAt,
        createdAtMs,
        isRead: false,
        postTitle: options.postTitle,
        authorName: options.authorName,
        authorUsername: options.authorUsername,
      },
      ...prev,
    ]);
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
    const post = posts.find((item) => item.id === id);
    const liked = likedIds.includes(id);
    setLikedIds((prev) => (liked ? prev.filter((item) => item !== id) : [...prev, id]));
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? { ...post, reactions: liked ? Math.max(post.reactions - 1, 0) : post.reactions + 1 }
          : post
      )
    );

    if (!liked && post?.username === currentUser.username) {
      addActivity("like", { postTitle: post.title });
    }
  };

  const toggleTopicFollow = (topic: string) => {
    setFollowedTopics((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic]
    );
  };

  const toggleAuthorFollow = (username: string) => {
    const authorPost = posts.find((post) => post.username === username);
    const isFollowing = followedAuthors.includes(username);

    setFollowedAuthors((prev) =>
      prev.includes(username) ? prev.filter((item) => item !== username) : [...prev, username]
    );

    if (!isFollowing && username === currentUser.username) {
      addActivity("follow", {
        authorName: authorPost?.author ?? currentUser.name,
        authorUsername: username,
      });
    }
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
    const post = posts.find((item) => item.id === postId);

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

    if (post?.username === currentUser.username) {
      addActivity("comment", { postTitle: post.title });
    }
  };

  const savedPosts = posts.filter((post) => savedIds.includes(post.id));
  const currentUserPosts = posts.filter((post) => post.username === currentUser.username);
  const unreadActivityCount = activities.filter((activity) => !activity.isRead).length;
  const commentsCountByPost = Object.fromEntries(
    Object.entries(commentsByPost).map(([postId, comments]) => [Number(postId), comments.length])
  );
  const totalLikesReceived = currentUserPosts.reduce((sum, post) => sum + post.reactions, 0);
  const totalCommentsReceived = currentUserPosts.reduce(
    (sum, post) => sum + (commentsCountByPost[post.id] ?? 0),
    0
  );
  const markActivitiesRead = (activityIds: number[]) => {
    if (activityIds.length === 0) {
      return;
    }

    const activityIdSet = new Set(activityIds);
    setActivities((prev) => {
      let changed = false;
      const nextActivities = prev.map((activity) => {
        if (!activity.isRead && activityIdSet.has(activity.id)) {
          changed = true;
          return { ...activity, isRead: true };
        }

        return activity;
      });

      return changed ? nextActivities : prev;
    });
  };

  return (
    <AppShell unreadActivityCount={unreadActivityCount}>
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
              followedTopics={followedTopics}
              followedAuthors={followedAuthors}
              commentsCountByPost={commentsCountByPost}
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
          path="/activity"
          element={<ActivityPage activities={activities} onMarkActivitiesRead={markActivitiesRead} />}
        />
        <Route
          path="/search"
          element={
            <SearchPage
              posts={posts}
              savedIds={savedIds}
              likedIds={likedIds}
              onToggleSave={toggleSave}
              onToggleLike={toggleLike}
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
          path="/dashboard"
          element={
            <DashboardPage
              currentUserPosts={currentUserPosts}
              savedCount={savedIds.length}
              totalLikesReceived={totalLikesReceived}
              totalCommentsReceived={totalCommentsReceived}
              commentsCountByPost={commentsCountByPost}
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
              followedTopics={followedTopics}
              followedAuthors={followedAuthors}
              savedIds={savedIds}
              likedIds={likedIds}
              onAddComment={addComment}
              onDeletePost={deleteOwnedPost}
              onToggleAuthorFollow={toggleAuthorFollow}
              onToggleTopicFollow={toggleTopicFollow}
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
              followedTopics={followedTopics}
              savedIds={savedIds}
              likedIds={likedIds}
              onToggleTopicFollow={toggleTopicFollow}
              onToggleSave={toggleSave}
              onToggleLike={toggleLike}
            />
          }
        />
        <Route
          path="/author/:username"
          element={
            <AuthorRoute
              posts={posts}
              followedAuthors={followedAuthors}
              savedIds={savedIds}
              likedIds={likedIds}
              onToggleAuthorFollow={toggleAuthorFollow}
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
