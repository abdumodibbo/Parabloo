import { Check, Layers3 } from "lucide-react";
import { onboardingInterests } from "../data/parablooData";
import type { CurrentPage } from "../types/parabloo";

interface OnboardingPageProps {
  selectedInterests: string[];
  setSelectedInterests: React.Dispatch<React.SetStateAction<string[]>>;
  setCurrentPage: (page: CurrentPage) => void;
}

export function OnboardingPage({ selectedInterests, setSelectedInterests, setCurrentPage }: OnboardingPageProps) {
  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest) ? prev.filter((item) => item !== interest) : [...prev, interest]
    );
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-16 lg:px-8">
      <div className="rounded-[36px] border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-8 sm:p-10 lg:p-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
            <Layers3 className="h-4 w-4" /> Early access onboarding
          </div>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Set up your finance interests.
          </h1>
          <p className="mt-4 text-sm leading-6 text-neutral-400 sm:text-base">
            This helps Parabloo shape your early feed and topic suggestions. Start with the areas you care about most.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <div className="flex flex-wrap gap-3">
            {onboardingInterests.map((interest) => {
              const selected = selectedInterests.includes(interest);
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

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-neutral-900 p-5">
            <div>
              <div className="text-sm font-medium text-white">Selected interests</div>
              <div className="mt-1 text-sm text-neutral-400">
                {selectedInterests.length > 0 ? selectedInterests.join(", ") : "Choose at least one area to continue."}
              </div>
            </div>
            <button
              onClick={() => setCurrentPage("feed")}
              className="rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-medium text-neutral-950"
            >
              Continue to Parabloo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
