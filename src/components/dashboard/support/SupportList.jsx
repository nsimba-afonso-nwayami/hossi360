const statusStyles = {
  aberto: "bg-blue-50 text-blue-700",
  "em curso": "bg-amber-50 text-amber-700",
  resolvido: "bg-green-50 text-green-700",
  fechado: "bg-gray-100 text-gray-600",
  cancelado: "bg-red-50 text-red-700",
};

const priorityStyles = {
  baixa: "bg-gray-100 text-gray-600",
  média: "bg-blue-50 text-blue-700",
  alta: "bg-orange-50 text-orange-700",
  urgente: "bg-red-50 text-red-700",
};

export default function SupportList({ requests }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="border-b border-gray-100 px-5 py-4">
        <h2 className="text-base font-semibold text-gray-900">
          Pedidos de suporte
        </h2>

        <p className="mt-1 text-xs text-muted">
          {requests.length} {requests.length === 1 ? "pedido" : "pedidos"}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead>
            <tr className="border-b border-gray-100 bg-background/70">
              {["Pedido", "Destino / responsável", "Estado / prioridade", "Prazo"].map(
                (heading) => (
                  <th
                    key={heading}
                    className="px-5 py-3 text-xs font-semibold text-muted"
                  >
                    {heading}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody>
            {requests.length > 0 ? (
              requests.map((request) => (
                <tr
                  key={request.id}
                  className="border-b border-gray-100 last:border-0 hover:bg-background/50"
                >
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-800">
                      {request.subject}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {request.category}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700">
                    {request.destination || "Por atribuir"}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex flex-col items-start gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          statusStyles[request.status] ||
                          "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {request.status}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          priorityStyles[request.priority] ||
                          "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {request.priority}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700">
                    {request.deadline || "Não definido"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="px-5 py-14 text-center"
                >
                  <div className="mx-auto flex max-w-sm flex-col items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background text-muted">
                      <i className="fas fa-inbox text-lg" />
                    </div>

                    <h3 className="mt-4 text-sm font-semibold text-gray-800">
                      Sem pedidos nesta vista.
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-muted">
                      Quando existirem pedidos correspondentes aos filtros
                      seleccionados, serão apresentados aqui.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}