/**
 * Model eval for the AI agent case (hf-lab): which open models were tested, on what job,
 * how they scored, and what was kept. Only measured results; plans are labelled as plans.
 */
type Row = { job: string; model: string; run: string; score: string; verdict: string; kept?: boolean };

const rows: Row[] = [
  {
    job: "Pull product-safety fields from listings",
    model: "Qwen2.5-3B-Instruct",
    run: "transformers, Mac GPU",
    score: "22 of 24 fields",
    verdict: "Baseline",
  },
  {
    job: "Same job",
    model: "Qwen2.5-7B-Instruct, 4-bit",
    run: "MLX on Apple silicon",
    score: "22 of 24, faster",
    verdict: "Kept: same accuracy, faster",
    kept: true,
  },
  {
    job: "Same job, model quotes evidence, code checks it",
    model: "Qwen2.5-7B-Instruct, 4-bit",
    run: "MLX + code checks",
    score: "24 of 24 · 112 of 120 on an unseen test",
    verdict: "Kept: evidence first, code decides",
    kept: true,
  },
  {
    job: "Match customer questions to help articles, across languages",
    model: "multilingual MiniLM embeddings + bge-reranker-v2-m3",
    run: "sentence-transformers",
    score: "11 of 12 matched",
    verdict: "Kept",
    kept: true,
  },
  {
    job: "Agent: check flagged documents",
    model: "Qwen2.5-7B-Instruct, 4-bit",
    run: "MLX, tool loop, 6 steps max",
    score: "54% precision (best of 3 versions)",
    verdict: "Kept for documents rules can’t settle",
    kept: true,
  },
  {
    job: "Same checks, no model",
    model: "Same 5 tools + plain rules",
    run: "Python",
    score: "100% precision",
    verdict: "Default decider",
    kept: true,
  },
];

const why = [
  "Open weights from Hugging Face, so it runs on a Mac mini and no data leaves the machine.",
  "Multilingual out of the box: Dutch, German and English questions land in the same place.",
  "A 7B model compressed to 4-bit fits on one machine, so every model or prompt change can be re-scored on the spot.",
];

const next = [
  "Qwen3.5-9B: newer and also reads images. Scored only on a fresh set of leads, never on the 21 the agent was tuned on.",
  "A vision model for product images: is the photo on the page the right model? First image checks are running.",
  "A fresh gold set from more countries, so every model and prompt is compared on documents it has not seen.",
];

export function ModelEval() {
  return (
    <div className="space-y-6 p-4 sm:p-6">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left text-[0.8rem] leading-snug">
          <caption className="sr-only">Model eval: jobs, open models from Hugging Face, how they run, scores and what was kept</caption>
          <thead>
            <tr className="border-b-2 border-accent text-[0.72rem] font-semibold text-accent">
              <th className="p-2">Job</th>
              <th className="p-2">Model (Hugging Face)</th>
              <th className="p-2">Runs on</th>
              <th className="p-2">Score</th>
              <th className="p-2">Decision</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-rule align-top">
                <th scope="row" className="p-2 font-semibold text-ink">{r.job}</th>
                <td className="p-2 text-muted">{r.model}</td>
                <td className="p-2 text-muted">{r.run}</td>
                <td className="p-2 font-semibold text-ink">{r.score}</td>
                <td className="p-2">
                  <span
                    className={`inline-block rounded-md px-2 py-1 text-[0.75rem] font-semibold ${
                      r.kept ? "bg-[#e3f6f5] text-[#2c698d] dark:bg-[#2c4f5c] dark:text-[#e3f6f5]" : "bg-surface text-muted"
                    }`}
                  >
                    {r.verdict}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid grid-cols-1 gap-6 border-t border-rule pt-5 text-[0.85rem] leading-relaxed sm:grid-cols-2">
        <div>
          <p className="text-[0.75rem] font-semibold text-accent">Why these models</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-4 text-muted marker:text-accent">
            {why.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[0.75rem] font-semibold text-accent">Next to explore</p>
          <ul className="mt-2 list-disc space-y-1.5 pl-4 text-muted marker:text-accent">
            {next.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
