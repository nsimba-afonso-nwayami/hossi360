import PlanStatusBadge from "./PlanStatusBadge";

export default function PlanList({ plans }) {
  if (plans.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white px-5 py-14 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-900/5 text-brand-700">
          <i className="fas fa-clipboard-list text-xl" />
        </div>

        <h3 className="mt-4 text-sm font-semibold text-gray-800">
          Nenhum plano encontrado
        </h3>

        <p className="mt-2 max-w-sm text-xs leading-5 text-muted">
          Não existem planos que correspondam aos filtros seleccionados.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Plano
              </th>
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Período
              </th>
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Responsável
              </th>
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Actividades
              </th>
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Prazo
              </th>
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Estado
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {plans.map((plan) => (
              <tr
                key={plan.id}
                className="transition-colors hover:bg-gray-50/70"
              >
                <td className="max-w-xs px-5 py-4">
                  <p className="text-sm font-semibold leading-5 text-gray-800">
                    {plan.title}
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    {plan.department}
                  </p>
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {plan.period}
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {plan.responsible}
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {plan.activities}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                  {plan.deadline}
                </td>

                <td className="px-5 py-4">
                  <PlanStatusBadge status={plan.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}