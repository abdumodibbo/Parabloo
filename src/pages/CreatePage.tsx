import { useEffect, useState } from "react";
import { PenSquare, Sparkles } from "lucide-react";
import { useBeforeUnload, useBlocker, useNavigate } from "react-router";
import { contentTypes, questActions, topics } from "../data/parablooData";
import { makePreview } from "../utils/text";
import { areDraftsEqual, clearDraft, getDraftStorageKey, loadDraft, persistDraft } from "../utils/drafts";
import { getPostPath } from "../utils/routes";
import type { Post, PublishInput, QuestAction, QuestActionKey } from "../types/parabloo";

interface CreatePageProps {
  initialPost?: Post | null;
  onSubmit: (input: PublishInput) => number;
}

const defaultDraft = {
  title: "Why is the naira still weakening despite policy changes?",
  type: "Research Note",
  topic: "Economy",
  body: `Policy changes do not always stabilize a currency quickly. In some cases, structural pressure, inflation expectations, and persistent FX demand can remain stronger than the immediate effect of policy action.

A clearer version of this argument needs to answer three questions. What specific policy changes are being referred to? Why might they be insufficient in the short term? And what evidence shows that confidence has not adjusted yet?

The post should then move from observation to argument by showing what is driving pressure and what conditions could change the outlook.`,
};

function getDraftValues(post?: Post | null) {
  if (!post) {
    return defaultDraft;
  }

  return {
    title: post.title,
    type: post.type,
    topic: post.topic,
    body: post.body,
  };
}

export function CreatePage({ initialPost, onSubmit }: CreatePageProps) {
  const isEditing = Boolean(initialPost);
  const navigate = useNavigate();
  const baseDraft = getDraftValues(initialPost);
  const draftStorageKey = getDraftStorageKey(initialPost?.id);
  const savedDraft = loadDraft(draftStorageKey);
  const initialDraft = savedDraft ?? baseDraft;
  const [title, setTitle] = useState(initialDraft.title);
  const [type, setType] = useState(initialDraft.type);
  const [topic, setTopic] = useState(initialDraft.topic);
  const [body, setBody] = useState(initialDraft.body);
  const [lastSavedDraft, setLastSavedDraft] = useState<PublishInput>(initialDraft);
  const [activeQuest, setActiveQuest] = useState<QuestActionKey>("thesis");
  const [pendingNavigationPostId, setPendingNavigationPostId] = useState<number | null>(null);

  const currentDraft: PublishInput = { title, type, topic, body };
  const hasUnsavedChanges = pendingNavigationPostId === null && !areDraftsEqual(currentDraft, lastSavedDraft);
  const blocker = useBlocker(hasUnsavedChanges);

  const questResult = questActions[activeQuest];

  useBeforeUnload(
    (event) => {
      if (!hasUnsavedChanges) {
        return;
      }

      persistDraft(draftStorageKey, currentDraft, baseDraft);
      event.preventDefault();
      event.returnValue = "";
    },
    { capture: true }
  );

  useEffect(() => {
    if (!hasUnsavedChanges) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      persistDraft(draftStorageKey, currentDraft, baseDraft);
      setLastSavedDraft(currentDraft);
    }, 500);

    return () => window.clearTimeout(timeoutId);
  }, [baseDraft, currentDraft, draftStorageKey, hasUnsavedChanges]);

  useEffect(() => {
    if (blocker.state !== "blocked") {
      return;
    }

    const shouldLeave = window.confirm("You have unsaved changes. Leave this page?");

    if (shouldLeave) {
      persistDraft(draftStorageKey, currentDraft, baseDraft);
      setLastSavedDraft(currentDraft);
      blocker.proceed();
      return;
    }

    blocker.reset();
  }, [baseDraft, blocker, currentDraft, draftStorageKey]);

  useEffect(() => {
    if (pendingNavigationPostId === null) {
      return;
    }

    navigate(getPostPath(pendingNavigationPostId));
  }, [navigate, pendingNavigationPostId]);

  const applyQuestSuggestion = () => {
    if (activeQuest === "thesis") {
      setBody(`${questResult.text}\n\n${body}`);
    }
    if (activeQuest === "structure") {
      setBody(`1. Define the policy change\n2. Explain why the market may still be unconvinced\n3. Show the pressure points keeping the naira weak\n4. End with what would change the outlook\n\n${body}`);
    }
    if (activeQuest === "counter") {
      setBody(`${body}\n\nCounter-view: ${questResult.text}`);
    }
    if (activeQuest === "evidence") {
      setBody(`${body}\n\nEvidence to include: ${questResult.text}`);
    }
    if (activeQuest === "missing") {
      setBody(`${body}\n\nMissing angle to address: ${questResult.text}`);
    }
  };

  const handleSubmit = () => {
    const nextPostId = onSubmit(currentDraft);
    clearDraft(draftStorageKey);
    setLastSavedDraft(currentDraft);
    setPendingNavigationPostId(nextPostId);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm text-emerald-300">{isEditing ? "Edit" : "Create"}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            {isEditing ? "Refine your post without losing your structure." : "Turn a rough finance thought into something worth sharing."}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-400">
            {isEditing
              ? "Update your existing post, keep the same voice, and use Quest if you want to sharpen the argument before saving."
              : "Use Quest to sharpen your thesis, test assumptions, and build a cleaner post before you publish."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div
            className={`rounded-2xl border px-4 py-2 text-sm ${
              hasUnsavedChanges
                ? "border-amber-500/20 bg-amber-500/10 text-amber-100"
                : "border-emerald-500/20 bg-emerald-500/10 text-emerald-200"
            }`}
          >
            {hasUnsavedChanges ? "Unsaved changes" : "Draft saved"}
          </div>
          <button
            onClick={handleSubmit}
            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-medium text-neutral-950"
          >
            <PenSquare className="h-4 w-4" /> {isEditing ? "Save changes" : "Publish draft"}
          </button>
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section className="rounded-[32px] border border-white/10 bg-neutral-900 p-6 lg:p-8">
          <div className="grid gap-4 md:grid-cols-2">
            <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-neutral-200 outline-none">
              {contentTypes.map((item) => (
                <option key={item} value={item} className="bg-neutral-900">
                  {item}
                </option>
              ))}
            </select>
            <select value={topic} onChange={(e) => setTopic(e.target.value)} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-neutral-200 outline-none">
              {topics.map((item) => (
                <option key={item} value={item} className="bg-neutral-900">
                  {item}
                </option>
              ))}
            </select>
          </div>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-6 w-full rounded-2xl border border-white/10 bg-neutral-950 px-5 py-4 text-2xl font-semibold text-white outline-none placeholder:text-neutral-500"
            placeholder="Write your title"
          />

          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="mt-5 min-h-[380px] w-full rounded-[28px] border border-white/10 bg-neutral-950 p-5 text-sm leading-7 text-neutral-300 outline-none placeholder:text-neutral-500"
            placeholder="Start with your rough idea here"
          />
        </section>

        <aside className="space-y-4">
          <div className="rounded-[28px] border border-emerald-500/20 bg-emerald-500/10 p-6">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-emerald-200">
              <Sparkles className="h-4 w-4" /> Quest
            </div>
            <div className="mt-4 space-y-3">
              {(Object.entries(questActions) as [QuestActionKey, QuestAction][]).map(([key, action]) => (
                <button
                  key={key}
                  onClick={() => setActiveQuest(key)}
                  className={`w-full rounded-2xl border px-4 py-3 text-left text-sm transition ${
                    activeQuest === key
                      ? "border-emerald-300/40 bg-neutral-950 text-white"
                      : "border-white/10 bg-neutral-950/50 text-neutral-100 hover:bg-neutral-950"
                  }`}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">Quest output</div>
            <div className="mt-4 text-xs uppercase tracking-[0.18em] text-neutral-500">{questResult.title}</div>
            <p className="mt-2 text-sm leading-6 text-neutral-300">{questResult.text}</p>
            <button onClick={applyQuestSuggestion} className="mt-4 rounded-xl bg-white px-4 py-2 text-sm font-medium text-neutral-950">
              Apply to draft
            </button>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-medium text-white">Live preview</div>
            <div className="mt-4 space-y-3">
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-300">{type}</span>
                <span className="rounded-full border border-white/10 px-2.5 py-1 text-neutral-300">{topic}</span>
              </div>
              <div className="text-lg font-semibold text-white">{title || "Untitled draft"}</div>
              <div className="text-sm leading-6 text-neutral-400">{makePreview(body, 180)}</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
