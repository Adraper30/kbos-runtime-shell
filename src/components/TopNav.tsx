export default function TopNav() {
  const items = [
    "Runtime",
    "Replay",
    "Evidence",
    "Challenges",
    "Operator Review",
    "Continuity",
    "History"
  ];

  return (
    <nav className="w-full border-b border-zinc-800 bg-black text-zinc-200">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-4 text-sm">
        <div className="font-semibold tracking-wide">
          KBOS Runtime Shell
        </div>

        <div className="flex flex-wrap gap-4 text-zinc-400">
          {items.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </nav>
  );
}
