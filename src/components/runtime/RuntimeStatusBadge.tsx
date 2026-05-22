type Props = {
  label: string;
  value: string;
};

export default function RuntimeStatusBadge({ label, value }: Props) {
  return (
    <div className="rounded-full border border-neutral-800 bg-black px-3 py-1">
      <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500">
        {label}
      </span>
      <span className="ml-2 text-xs text-neutral-200">
        {value}
      </span>
    </div>
  );
}
