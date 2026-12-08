const approvalStyles = {
  Rascunho: "bg-gray-100 text-gray-700",
  "Validação do departamento": "bg-blue-50 text-blue-700",
  "Validação financeira": "bg-indigo-50 text-indigo-700",
  "Validação da direcção": "bg-purple-50 text-purple-700",
  "Aprovação final": "bg-amber-50 text-amber-700",
  Aprovada: "bg-green-50 text-green-700",
  "Devolvida para correcção": "bg-orange-50 text-orange-700",
  Rejeitada: "bg-red-50 text-red-700",
  Cancelada: "bg-gray-100 text-gray-600",
};

export default function PurchaseList({ purchases }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="border-b border-gray-100 px-5 py-4">
        <h2 className="text-base font-semibold text-gray-900">
          Solicitações de aquisição
        </h2>
        <p className="mt-1 text-xs text-muted">
          {purchases.length}{" "}
          {purchases.length === 1 ? "solicitação" : "solicitações"}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead>
            <tr className="border-b border-gray-100 bg-background/70">
              {[
                "NSAD / solicitante",
                "Departamento",
                "Valor para aprovação",
                "Aprovação",
                "Data",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-5 py-3 text-xs font-semibold text-muted"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {purchases.length > 0 ? (
              purchases.map((purchase) => (
                <tr
                  key={purchase.id}
                  className="border-b border-gray-100 last:border-0 hover:bg-background/50"
                >
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-gray-800">
                      {purchase.reference || "NSAD — Rascunho"}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {purchase.requester}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700">
                    {purchase.department}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-gray-800">
                    {new Intl.NumberFormat("pt-PT", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }).format(purchase.total)}{" "}
                    {purchase.currency}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                        approvalStyles[purchase.status] ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {purchase.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700">
                    {purchase.date}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-5 py-14 text-center">
                  <div className="mx-auto flex max-w-sm flex-col items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background text-muted">
                      <i className="fas fa-file-invoice text-lg" />
                    </div>

                    <h3 className="mt-4 text-sm font-semibold text-gray-800">
                      Sem NSAD nesta vista.
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-muted">
                      As solicitações de aquisição correspondentes aos filtros
                      seleccionados serão apresentadas aqui.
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