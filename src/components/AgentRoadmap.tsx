/**
 * Roadmap for the AI agent pilot (hf-lab): the modules done, the one running now, and what comes next.
 * Dates and results come from the project's commit history and module notes.
 */
type Step = { when: string; title: string; detail: string };

const done: Step[] = [
  { when: "Oct 2026", title: "Local models on a Mac mini", detail: "Hugging Face models running on Apple silicon, first pipeline." },
  { when: "Oct 2026", title: "Model size vs grounding", detail: "Small models compared on answering only from a help article." },
  { when: "Oct 2026", title: "Multilingual search", detail: "Questions grouped across languages; 11 of 12 matched to the right article." },
  { when: "Oct 2026", title: "Extraction with evidence", detail: "24 of 24 fields; 112 of 120 on an unseen test." },
  { when: "Dec 2026", title: "Home.ID pages + rules", detail: "21 Dutch product pages and their PDFs; rules flag 21 leads." },
  { when: "Dec 2026", title: "Gold set", detail: "40 documents checked by hand; rules score 38% precision." },
  { when: "Dec 2026", title: "AI agent", detail: "Tool-using agent, 3 versions scored; code decides, agent escalates." },
];

const now: Step[] = [
  { when: "Now", title: "Product images", detail: "Is the photo on the page the right model? Metadata checks done, vision model next." },
];

const next: Step[] = [
  { when: "Next", title: "Newer model, fresh leads", detail: "Qwen3.5-9B, scored only on leads it has never seen." },
  { when: "Next", title: "Review screen", detail: "A reviewer app with a “Why?” panel that replays the agent’s trace." },
  { when: "Later", title: "More countries", detail: "A fresh gold set per market before the pilot scales." },
];

function Column({ label, steps, state }: { label: string; steps: Step[]; state: "done" | "now" | "next" }) {
  const dot =
    state === "done"
      ? "bg-accent border-accent"
      : state === "now"
        ? "bg-bg border-accent ring-4 ring-[#bae8e8] dark:ring-[#2c4f5c]"
        : "bg-bg border-muted";
  return (
    <div>
      <p className="text-[0.75rem] font-semibold text-accent">{label}</p>
      <ol className="mt-3 border-l-2 border-rule pl-5">
        {steps.map((s) => (
          <li key={s.title} className="relative pb-4 last:pb-0">
            <span aria-hidden="true" className={`absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 ${dot}`} />
            <p className="text-[0.7rem] text-muted">{s.when}</p>
            <p className="text-[0.85rem] font-semibold text-ink">{s.title}</p>
            <p className="text-[0.8rem] leading-snug text-muted">{s.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function AgentRoadmap() {
  return (
    <div className="grid grid-cols-1 gap-8 p-4 sm:p-6 md:grid-cols-3">
      <Column label="Done" steps={done} state="done" />
      <Column label="Running now" steps={now} state="now" />
      <Column label="Next" steps={next} state="next" />
    </div>
  );
}
