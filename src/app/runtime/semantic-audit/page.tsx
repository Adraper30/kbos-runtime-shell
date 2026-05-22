import {
  getSemanticVocabulary,
  validateSemanticCompatibility
} from "@/lib/semantic/semanticRegistry";

export default function SemanticAuditPage() {
  const vocabulary = getSemanticVocabulary();
  const validation = validateSemanticCompatibility();

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="mx-auto max-w-7xl">
        <div className="border border-zinc-900 bg-zinc-950 rounded-2xl p-6 mb-8">
          <div className="text-xs uppercase tracking-[0.3em] text-zinc-500 mb-3">
            Semantic Survivability Audit
          </div>

          <h1 className="text-4xl font-semibold mb-4">
            Runtime vocabulary and historical meaning persistence.
          </h1>

          <p className="text-zinc-400 max-w-3xl">
            KBOS preserves operational meaning over time by making state language inspectable,
            bounded, challengeable, and resistant to hidden reinterpretation.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-4 mb-8">
          <div className="border border-zinc-900 bg-zinc-950 rounded-2xl p-5">
            <div className="text-xs uppercase text-zinc-500 mb-2">Semantic State</div>
            <div className="text-2xl font-semibold">{validation.semantic_state}</div>
          </div>

          <div className="border border-zinc-900 bg-zinc-950 rounded-2xl p-5">
            <div className="text-xs uppercase text-zinc-500 mb-2">Vocabulary State</div>
            <div className="text-2xl font-semibold">{validation.vocabulary_state}</div>
          </div>

          <div className="border border-zinc-900 bg-zinc-950 rounded-2xl p-5">
            <div className="text-xs uppercase text-zinc-500 mb-2">States Checked</div>
            <div className="text-2xl font-semibold">{validation.checked_state_count}</div>
          </div>

          <div className="border border-zinc-900 bg-zinc-950 rounded-2xl p-5">
            <div className="text-xs uppercase text-zinc-500 mb-2">Human Review</div>
            <div className="text-2xl font-semibold">REQUIRED</div>
          </div>
        </div>

        <div className="space-y-4">
          {vocabulary.states.map((item) => (
            <div key={item.state} className="border border-zinc-900 bg-zinc-950 rounded-2xl p-5">
              <div className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-2">
                {item.state}
              </div>

              <div className="text-sm text-zinc-300 mb-2">
                {item.meaning}
              </div>

              <div className="text-sm text-amber-300">
                Boundary: {item.boundary}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
