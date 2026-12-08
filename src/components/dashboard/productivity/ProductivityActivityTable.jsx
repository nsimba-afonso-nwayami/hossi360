const statusStyles = {
  "em curso": "bg-blue-50 text-blue-700",
  concluído: "bg-green-50 text-green-700",
  "em atraso": "bg-red-50 text-red-700",
  "em revisão": "bg-amber-50 text-amber-700",
};

function formatDate(value) {
  if (!value) return "—";

  const [day, month, year] = value.split("/");
  return `${day}/${month}/${year}`;
}

export default function ProductivityActivityTable({ activities }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Actividade / responsável
              </th>
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Estado
              </th>
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Organização
              </th>
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Prazo
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {activities.map((activity) => {
              const statusKey = activity.status.toLowerCase();
              const statusStyle =
                statusStyles[statusKey] || "bg-gray-100 text-gray-600";

              return (
                <tr
                  key={activity.id}
                  className="transition-colors hover:bg-gray-50/70"
                >
                  <td className="px-5 py-4">
                    <p className="max-w-md text-sm font-semibold leading-6 text-gray-800">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {activity.responsible}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold capitalize ${statusStyle}`}
                    >
                      {activity.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs text-gray-600">
                      {activity.subtasks} subtarefas · {activity.precedents}{" "}
                      precedentes
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-xs font-medium text-gray-700">
                    {formatDate(activity.deadline)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
