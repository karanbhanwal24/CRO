import { useState } from "react";

const sampleUrl = "https://gymshark.com";

function ScoreBadge({ label, value, tone }) {
  const tones = {
    warm: "bg-amber-100 text-amber-900",
    hot: "bg-rose-100 text-rose-900",
    cool: "bg-teal-100 text-teal-900",
  };

  return (
    <div className="rounded-2xl border border-white/60 bg-white/80 p-4 shadow-sm backdrop-blur">
      <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{label}</div>
      <div className={`mt-2 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${tones[tone]}`}>
        {value}
      </div>
    </div>
  );
}

function EvidenceCard({ label, value }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="text-sm font-medium text-slate-500">{label}</div>
      <div className="mt-3 text-3xl font-semibold text-slate-900">{value}</div>
    </div>
  );
}

export default function App() {
  const [url, setUrl] = useState(sampleUrl);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/audit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        throw new Error("Audit failed. Check that the Flask API is running on port 5000.");
      }

      const result = await response.json();
      setData(result);
    } catch (submissionError) {
      setData(null);
      setError(submissionError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,122,89,0.28),_transparent_32%),linear-gradient(180deg,_#fff7ed_0%,_#ffffff_36%,_#eff6ff_100%)] text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-8 sm:px-6 lg:px-8">
        <header className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/70 shadow-glow backdrop-blur">
          <div className="grid gap-8 px-6 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-10">
            <div>
              <div className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-orange-700">
                React + Tailwind Frontend
              </div>
              <h1 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Audit any Shopify storefront and turn weak merchandising signals into testable CRO actions.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                Submit a homepage URL, inspect the evidence the crawler found, then prioritize the highest-leverage
                experiments by impact, confidence, and effort.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="rounded-[1.75rem] bg-slate-950 p-6 text-white shadow-2xl">
              <label htmlFor="url" className="text-sm font-medium text-slate-300">
                Shopify store URL
              </label>
              <input
                id="url"
                type="url"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder="https://your-store.com"
                required
                className="mt-3 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-base text-white outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/40"
              />
              <button
                type="submit"
                disabled={loading}
                className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-coral px-4 py-3 text-base font-semibold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Running audit..." : "Run CRO audit"}
              </button>
              <p className="mt-4 text-sm leading-6 text-slate-400">
                The frontend proxies requests to the Flask backend at <span className="font-semibold text-white">/audit</span>.
              </p>
              {error ? <div className="mt-4 rounded-2xl bg-rose-500/15 p-4 text-sm text-rose-200">{error}</div> : null}
            </form>
          </div>
        </header>

        <main className="mt-8 grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <section className="rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-slate-950">Evidence snapshot</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">What the crawler detected on the homepage.</p>
              </div>
              {data?.title ? (
                <div className="max-w-52 rounded-2xl bg-slate-100 px-4 py-3 text-right text-sm font-medium text-slate-600">
                  {data.title}
                </div>
              ) : null}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <EvidenceCard label="Images" value={data?.evidence?.images ?? "--"} />
              <EvidenceCard label="Product Links" value={data?.evidence?.product_links ?? "--"} />
              <EvidenceCard
                label="Add to Cart Mentions"
                value={data?.evidence?.homepage_add_to_cart_mentions ?? "--"}
              />
            </div>

            <div className="mt-6 rounded-3xl bg-slate-100 p-5">
              <div className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Competitor view</div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {data?.competitor_comparison ?? "Run an audit to populate the comparison placeholder returned by the API."}
              </p>
            </div>
          </section>

          <section className="rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-slate-950">Opportunity stack</h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Ranked recommendations generated from the homepage evidence.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {data?.recommendations?.length ? (
                data.recommendations.map((item) => (
                  <article key={item.opportunity} className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-slate-950">{item.opportunity}</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{item.evidence}</p>
                      </div>
                      <div className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
                        Priority {item.priority}
                      </div>
                    </div>

                    <div className="mt-5 grid gap-3 sm:grid-cols-3">
                      <ScoreBadge label="Impact" value={item.impact} tone="hot" />
                      <ScoreBadge label="Confidence" value={item.confidence} tone="cool" />
                      <ScoreBadge label="Effort" value={item.effort} tone="warm" />
                    </div>

                    <div className="mt-5 rounded-3xl bg-mist p-5">
                      <div className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Experiment brief</div>
                      <p className="mt-3 text-sm leading-6 text-slate-700">{item.experiment.hypothesis}</p>
                      <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-700">
                        <span className="rounded-full bg-white px-3 py-1 font-medium">KPI: {item.experiment.primary_kpi}</span>
                        <span className="rounded-full bg-white px-3 py-1 font-medium">Duration: {item.experiment.duration}</span>
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <div className="rounded-[1.75rem] border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm leading-6 text-slate-500">
                  No recommendations yet. Run an audit to render the opportunity list.
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
