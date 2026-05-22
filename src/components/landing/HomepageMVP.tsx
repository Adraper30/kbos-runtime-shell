const replayNodes = [
  { time: "09:14", label: "Operational event captured", state: "confirmed", uncertainty: "low", review: "human review visible" },
  { time: "09:22", label: "Context reconstructed", state: "partial", uncertainty: "medium", review: "review pending" },
  { time: "09:31", label: "Disagreement preserved", state: "disagreement", uncertainty: "visible", review: "challenge open" },
  { time: "09:44", label: "Continuity restored", state: "review_pending", uncertainty: "bounded", review: "human confirmation required" }
];

export default function HomepageMVP() {
  return (
    <main className="min-h-screen bg-[#0f141a] text-slate-100">
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="mb-5 text-sm uppercase tracking-[0.35em] text-slate-400">KBOS</p>
        <h1 className="max-w-4xl text-5xl font-semibold tracking-tight md:text-7xl">
          Replayable operational systems.
        </h1>
        <p className="mt-8 max-w-2xl text-xl leading-8 text-slate-300">
          Inspectable infrastructure designed around replayability, operational visibility, and human review.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href="/replay-demo" className="rounded-2xl border border-slate-500 px-5 py-3 text-sm text-slate-100 hover:bg-slate-800">
            View replay demo
          </a>
          <a href="/principles" className="rounded-2xl border border-slate-700 px-5 py-3 text-sm text-slate-300 hover:bg-slate-900">
            Read principles
          </a>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-6 py-10 md:grid-cols-4">
        {["Replay operations", "Inspectability", "Challengeability", "Operational continuity"].map((item) => (
          <div key={item} className="rounded-3xl border border-slate-800 bg-slate-950/40 p-6">
            <h2 className="text-lg font-medium">{item}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Built to make operational state visible without pretending to replace human judgment.
            </p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-[2rem] border border-slate-800 bg-slate-950/50 p-8">
          <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Replay demonstration</p>
          <h2 className="mt-4 text-3xl font-semibold">Follow what happened. See what remains uncertain.</h2>
          <div className="mt-8 space-y-4">
            {replayNodes.map((node) => (
              <div key={node.time} className="grid gap-4 rounded-2xl border border-slate-800 bg-[#111923] p-5 md:grid-cols-5">
                <div className="text-slate-400">{node.time}</div>
                <div className="md:col-span-2">{node.label}</div>
                <div className="text-sm text-blue-200">{node.state}</div>
                <div className="text-sm text-slate-400">{node.review}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 p-8">
          <h2 className="text-3xl font-semibold">Challengeability over authority.</h2>
          <p className="mt-5 leading-7 text-slate-300">
            KBOS is designed so questions, disagreement, partial reconstruction, and review states remain visible.
          </p>
        </div>
        <div className="rounded-3xl border border-slate-800 p-8">
          <h2 className="text-3xl font-semibold">Visibility without omniscience.</h2>
          <p className="mt-5 leading-7 text-slate-300">
            It does not govern reality, replace people, score operators, or silently normalize institutional behavior.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-semibold">Minimal principles</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {["Human review required", "Uncertainty remains visible", "Replayability over opacity", "Challengeability over authority"].map((p) => (
            <div key={p} className="rounded-2xl border border-slate-800 p-5 text-slate-300">{p}</div>
          ))}
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-6 py-16 text-sm text-slate-500">
        Operational continuity should feel calm, inspectable, and bounded. No mythology. No hidden authority.
      </footer>
    </main>
  );
}