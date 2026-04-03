import { useEffect, useMemo, useState } from "react";
import { Check, Layers3 } from "lucide-react";
import { Link } from "react-router";
import { onboardingInterests } from "../data/parablooData";
import { getPathForPage } from "../utils/routes";

interface PreferencesPageProps {
  selectedInterests: string[];
  setSelectedInterests: React.Dispatch<React.SetStateAction<string[]>>;
}

export function PreferencesPage({ selectedInterests, setSelectedInterests }: PreferencesPageProps) {
  const [draftInterests, setDraftInterests] = useState(selectedInterests);
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    setDraftInterests(selectedInterests);
  }, [selectedInterests]);

  const hasChanges = useMemo(() => {
    if (draftInterests.length !== selectedInterests.length) {
      return true;
    }

    return draftInterests.some((interest) => !selectedInterests.includes(interest));
  }, [draftInterests, selectedInterests]);

  const toggleInterest = (interest: string) => {
    setSaveMessage("");
    setDraftInterests((prev) =>
      prev.includes(interest) ? prev.filter((item) => item !== interest) : [...prev, interest]
    );
  };

  const handleSave = () => {
    setSelectedInterests(draftInterests);
    setSaveMessage("Preferences saved. Home and Explore are updated.");
  };

  const handleReset = () => {
    setDraftInterests(selectedInterests);
    setSaveMessage("");
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
      <div className="rounded-[36px] border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-8 sm:p-10 lg:p-12">
        <div className="mx-auto max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
            <Layers3 className="h-4 w-4" /> Preferences
          </div>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Update your discovery interests.
          </h1>
          <p className="mt-4 text-sm leading-6 text-neutral-400 sm:text-base">
            Use the same interests from onboarding to tune what shows up in your Home recommendations and Explore For You view.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <div className="flex flex-wrap gap-3">
            {onboardingInterests.map((interest) => {
              const selected = draftInterests.includes(interest);
              return (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm transition ${
                    selected
                      ? "bg-emerald-400 text-neutral-950"
                      : "border border-white/10 bg-white/5 text-neutral-200 hover:border-white/20 hover:bg-white/10"
                  }`}
                >
                  {selected && <Check className="h-4 w-4" />} {interest}
                </button>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-neutral-900 p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="text-sm font-medium text-white">Selected interests</div>
                <div className="mt-1 text-sm text-neutral-400">
                  {draftInterests.length > 0 ? draftInterests.join(", ") : "No interests selected yet."}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleReset}
                  disabled={!hasChanges}
                  className="rounded-2xl border border-white/10 px-5 py-3 text-sm font-medium text-neutral-200 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Reset
                </button>
                <button
                  onClick={handleSave}
                  disabled={!hasChanges}
                  className="rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-medium text-neutral-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Save preferences
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 text-sm lg:flex-row lg:items-center lg:justify-between">
              <div className={saveMessage ? "text-emerald-300" : "text-neutral-500"}>
                {saveMessage || "Saving updates immediately refreshes personalized discovery across the app."}
              </div>
              <Link
                to={getPathForPage("profile")}
                className="text-neutral-300 transition hover:text-white"
              >
                Back to profile
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
