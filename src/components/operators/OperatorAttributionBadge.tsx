type OperatorAttributionBadgeProps = {
  operatorId: string;
  displayName: string;
  roleLabel: string;
};

export function OperatorAttributionBadge(
  props: OperatorAttributionBadgeProps
) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-950 px-3 py-1 text-xs text-neutral-300">
      <div className="h-2 w-2 rounded-full bg-cyan-500" />

      <span className="font-medium text-white">
        {props.displayName}
      </span>

      <span className="text-neutral-500">
        {props.roleLabel}
      </span>

      <span className="text-neutral-600">
        {props.operatorId}
      </span>
    </div>
  );
}
