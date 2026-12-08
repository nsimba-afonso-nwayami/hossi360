const accessStyles = {
  Activo: "bg-green-50 text-green-700",
  Suspenso: "bg-red-50 text-red-700",
};

export default function TeamList({ people }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900">Pessoas</h2>
          <p className="mt-1 text-xs text-muted">
            {people.length} / 10 pessoas
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead>
            <tr className="border-b border-gray-100 bg-background/70">
              {[
                "Nome",
                "E-mail",
                "Departamento",
                "Função",
                "Acesso",
                "Acções",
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

          <tbody className="divide-y divide-gray-100">
            {people.length > 0 ? (
              people.map((person) => (
                <tr
                  key={person.id}
                  className="transition-colors hover:bg-background/50"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-900/10 text-xs font-semibold text-brand-900">
                        {person.initials}
                      </div>

                      <span className="whitespace-nowrap text-sm font-medium text-gray-800">
                        {person.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-muted">
                    {person.email}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700">
                    {person.department}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-700">
                    {person.role}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
                        accessStyles[person.access] ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          person.access === "Activo"
                            ? "bg-green-600"
                            : "bg-red-600"
                        }`}
                      />
                      {person.access}
                    </span>
                  </td>

                  <td className="px-5 py-4" />
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-12 text-center text-sm text-muted"
                >
                  Nenhuma pessoa encontrada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}