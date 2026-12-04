const statusStyles = {
  "Por iniciar": "bg-gray-100 text-gray-700",
  "Em curso": "bg-blue-50 text-blue-700",
  Bloqueado: "bg-red-50 text-red-700",
  "Em revisão": "bg-amber-50 text-amber-700",
  Concluído: "bg-green-50 text-green-700",
  Cancelado: "bg-gray-100 text-gray-600",
};

export default function ServiceOrderItem({ order }) {
  const statusStyle =
    statusStyles[order.status] || "bg-gray-100 text-gray-600";

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 transition-all duration-200 hover:border-brand-500/30 hover:shadow-md sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-brand-700">
            {order.number}
          </p>

          <h3 className="mt-1 text-sm font-semibold leading-6 text-gray-900">
            {order.title}
          </h3>
        </div>

        <span
          className={`inline-flex w-fit shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold ${statusStyle}`}
        >
          {order.status}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 border-t border-gray-100 pt-4 sm:grid-cols-3">
        <div>
          <p className="text-xs text-muted">Cliente / equipamento</p>
          <p className="mt-1 text-sm font-medium text-gray-800">
            {order.client}
          </p>
        </div>

        <div>
          <p className="text-xs text-muted">Local</p>
          <p className="mt-1 text-sm font-medium text-gray-800">
            {order.location}
          </p>
        </div>

        <div>
          <p className="text-xs text-muted">Responsável</p>
          <p className="mt-1 text-sm font-medium text-gray-800">
            {order.responsible}
          </p>
        </div>
      </div>
    </article>
  );
}