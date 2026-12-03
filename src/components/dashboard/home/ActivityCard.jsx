export default function ActivityCard({
  title,
  responsible,
  date,
  status,
}) {
  const statusStyles = {
    "Em curso": "bg-blue-50 text-blue-700",
    Concluído: "bg-green-50 text-green-700",
    "Em atraso": "bg-red-50 text-red-700",
  };

  const currentStatus =
    statusStyles[status] || "bg-gray-100 text-gray-600";

  return (
    <div className="flex flex-col gap-3 border-b border-gray-100 py-4 last:border-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-medium leading-6 text-gray-800">
          {title}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
          <span>{responsible}</span>
          <span className="text-gray-300">•</span>
          <span>{date}</span>
        </div>
      </div>

      <span
        className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold ${currentStatus}`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            status === "Concluído"
              ? "bg-green-600"
              : status === "Em atraso"
                ? "bg-red-600"
                : "bg-blue-600"
          }`}
        />

        {status}
      </span>
    </div>
  );
}
