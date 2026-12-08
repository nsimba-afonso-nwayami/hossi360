export default function AbsenceTable({ absences }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] border-collapse text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Utilizador
              </th>
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Período
              </th>
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Motivo
              </th>
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Estado / acções
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {absences.length > 0 ? (
              absences.map((absence) => (
                <tr key={absence.id}>
                  <td className="px-5 py-4 text-sm font-medium text-gray-800">
                    {absence.user}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-xs text-gray-600">
                    {absence.startDate} — {absence.endDate}
                  </td>

                  <td className="px-5 py-4 text-xs text-gray-600">
                    {absence.category}
                  </td>

                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-700">
                      {absence.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="px-5 py-8 text-center text-sm text-muted"
                >
                  Sem ausências registadas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
