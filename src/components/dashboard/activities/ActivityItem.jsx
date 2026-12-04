const statusStyles = {
  "Por iniciar": "bg-gray-100 text-gray-700",
  "Em curso": "bg-blue-50 text-blue-700",
  Bloqueado: "bg-red-50 text-red-700",
  "Em revisão": "bg-amber-50 text-amber-700",
  Concluído: "bg-green-50 text-green-700",
  Cancelado: "bg-gray-100 text-gray-600",
};

const priorityStyles = {
  Média: "bg-blue-50 text-blue-700",
  Baixa: "bg-gray-100 text-gray-600",
  Alta: "bg-orange-50 text-orange-700",
  Urgente: "bg-red-50 text-red-700",
};

export default function ActivityItem({ activity }) {
  const statusStyle =
    statusStyles[activity.status] || "bg-gray-100 text-gray-600";

  const priorityStyle =
    priorityStyles[activity.priority] || "bg-gray-100 text-gray-600";

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 transition-all duration-200 hover:border-brand-500/30 hover:shadow-md sm:p-6">
      <div className="flex flex-col gap-5">
        {/* Título e estado */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold leading-6 text-gray-900">
              {activity.title}
            </h3>

            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
              <span className="font-medium text-brand-700">
                {activity.code}
              </span>

              <span className="text-gray-300">•</span>

              <span>{activity.department}</span>
            </div>
          </div>

          <span
            className={`inline-flex w-fit shrink-0 items-center rounded-full px-3 py-1 text-[11px] font-semibold ${statusStyle}`}
          >
            {activity.status}
          </span>
        </div>

        {/* Informações */}
        <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-4 sm:grid-cols-4">
          <div>
            <p className="text-xs text-muted">Responsável</p>

            <div className="mt-2 flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-900/5 text-[10px] font-semibold text-brand-900">
                {activity.initials || "—"}
              </span>

              <span className="text-xs font-medium text-gray-800">
                {activity.responsible || "Por atribuir"}
              </span>
            </div>
          </div>

          <div>
            <p className="text-xs text-muted">Prioridade</p>

            <span
              className={`mt-2 inline-flex rounded-full px-3 py-1 text-[11px] font-semibold ${priorityStyle}`}
            >
              {activity.priority}
            </span>
          </div>

          <div>
            <p className="text-xs text-muted">Prazo</p>

            <p className="mt-2 text-xs font-medium text-gray-800">
              {activity.deadline || "Não definido"}
            </p>
          </div>

          <div>
            <p className="text-xs text-muted">Progresso</p>

            <div className="mt-2 flex items-center gap-2">
              {activity.progress !== null ? (
                <>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100">
                    <div
                      className="h-full rounded-full bg-brand-700 transition-all duration-300"
                      style={{
                        width: `${Math.min(
                          Math.max(activity.progress, 0),
                          100
                        )}%`,
                      }}
                    />
                  </div>

                  <span className="text-xs font-semibold text-gray-800">
                    {activity.progress}%
                  </span>
                </>
              ) : (
                <span className="text-xs text-muted">Não definido</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}