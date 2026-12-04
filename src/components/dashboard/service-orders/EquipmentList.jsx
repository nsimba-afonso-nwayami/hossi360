export default function EquipmentList({ equipment }) {
  if (equipment.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white px-5 py-14 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-900/5 text-brand-700">
          <i className="fas fa-laptop text-xl" />
        </div>

        <h3 className="mt-4 text-sm font-semibold text-gray-800">
          Sem registos
        </h3>

        <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-muted">
          Comece pelo cliente e equipamento, depois crie a ordem de serviço.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Nome
              </th>
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Cliente / equipamento
              </th>
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Local
              </th>
              <th className="px-5 py-4 text-xs font-semibold text-gray-600">
                Acções
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {equipment.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                  {item.name}
                </td>
                <td className="px-5 py-4 text-sm text-gray-600">
                  {item.client}
                </td>
                <td className="px-5 py-4 text-sm text-gray-600">
                  {item.location}
                </td>
                <td className="px-5 py-4 text-sm text-muted">—</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}