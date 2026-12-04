export default function ClientsList({ clients, onConsult }) {
  if (clients.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white px-5 py-14 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-900/5 text-brand-700">
          <i className="fas fa-building text-xl" />
        </div>

        <h3 className="mt-4 text-sm font-semibold text-gray-800">
          Nenhum cliente encontrado
        </h3>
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
                Contacto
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
            {clients.map((client) => (
              <tr key={client.id} className="transition-colors hover:bg-gray-50">
                <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                  {client.name}
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {client.contact}
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {client.location}
                </td>

                <td className="px-5 py-4">
                  <button
                    type="button"
                    onClick={() => onConsult(client)}
                    className="text-xs font-semibold text-brand-700 transition-colors hover:text-brand-900"
                  >
                    Consultar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}