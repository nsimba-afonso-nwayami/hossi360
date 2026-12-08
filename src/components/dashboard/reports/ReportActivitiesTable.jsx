const statusStyles = {
  "em curso": "bg-blue-50 text-blue-700",
  concluído: "bg-green-50 text-green-700",
  "por iniciar": "bg-gray-100 text-gray-600",
  bloqueado: "bg-red-50 text-red-700",
  "em revisão": "bg-amber-50 text-amber-700",
  cancelado: "bg-gray-100 text-gray-500",
};

const priorityStyles = {
  média: "text-gray-600",
  alta: "text-orange-700",
  baixa: "text-gray-500",
  urgente: "text-red-700",
};

export default function ReportActivitiesTable({ activities }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              {[
                "Actividade",
                "Responsável",
                "Estado",
                "Prioridade",
                "Prazo",
                "Progresso",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-5 py-4 text-xs font-semibold text-gray-600"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {activities.length > 0 ? (
              activities.map((activity) => {
                const status = activity.status.toLowerCase();
                const priority = activity.priority.toLowerCase();

                return (
                  <tr
                    key={activity.id}
                    className="transition-colors hover:bg-gray-50/70"
                  >
                    <td className="px-5 py-4">
                      <p className="max-w-md text-sm font-semibold leading-6 text-gray-800">
                        {activity.title}
                      </p>

                      <p className="mt-1 text-[11px] text-muted">
                        {activity.code} · {activity.department}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-900/10 text-[10px] font-semibold text-brand-900">
                          {activity.initials}
                        </div>

                        <span className="text-xs font-medium text-gray-700">
                          {activity.responsible}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold capitalize ${
                          statusStyles[status] || "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {activity.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`text-xs font-semibold capitalize ${
                          priorityStyles[priority] || "text-gray-600"
                        }`}
                      >
                        {activity.priority}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-xs text-gray-700">
                      {activity.deadline}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 w-20 overflow-hidden rounded-full bg-gray-100">
                          <div
                            className="h-full rounded-full bg-brand-700"
                            style={{
                              width: `${Math.min(
                                Math.max(activity.progress, 0),
                                100
                              )}%`,
                            }}
                          />
                        </div>

                        <span className="text-xs font-medium tabular-nums text-gray-700">
                          {activity.progress}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-12 text-center text-sm text-muted"
                >
                  Não existem actividades para os filtros seleccionados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
