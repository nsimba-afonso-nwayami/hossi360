export default function PlanCard({
  title,
  frequency,
  activities,
}) {
  return (
    <div className="flex cursor-pointer items-start gap-3 border-b border-gray-100 py-4 transition-colors hover:bg-background/60 last:border-0 last:pb-0">
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-medium leading-6 text-gray-800">
          {title}
        </h3>

        <p className="mt-2 text-xs text-muted">
          {frequency}
          <span className="mx-2 text-gray-300">•</span>
          {activities} {activities === 1 ? "actividade" : "actividades"}
        </p>
      </div>

      <i className="fas fa-chevron-right mt-2 shrink-0 text-xs text-gray-400" />
    </div>
  );
}
