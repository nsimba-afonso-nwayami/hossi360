const comparisonRows = [
  {
    category: "Funcionalidades",
    items: [
      ["Planos e actividades", true, true, true, true],
      ["Reuniões e calendário", true, true, true, true],
      ["Documentos", true, false, true, true],
      ["Ordens de serviço", true, false, true, true],
      ["Suporte interno", true, true, true, true],
      ["Correio integrado", true, false, false, true],
      ["Produtividade", true, false, false, true],
      ["Projectos", true, false, true, true],
      ["Compras e aprovisionamento", true, false, true, true],
      ["Pagamentos mensais", true, false, false, true],
      ["Stock", true, false, false, true],
      ["Património", true, false, false, true],
      ["Finanças", true, false, false, true],
      ["Frota", true, false, false, true],
      ["Combustível", true, false, false, true],
      ["Automatizações", true, false, false, true],
      ["Aplicações desktop", "planned", false, false, "planned"],
      ["Aplicações móveis", "planned", false, false, "planned"],
      ["Conferência e colaboração", true, false, false, true],
      ["Assistência remota integrada", "planned", false, false, "planned"],
    ],
  },
  {
    category: "Apoio e serviços",
    items: [
      ["Guias de utilização", true, true, true, true],
      ["Suporte por e-mail", false, true, true, true],
      ["Orientações de configuração", false, false, true, true],
      ["Materiais de formação", false, false, true, true],
      ["Implantação acompanhada", false, false, false, true],
      ["Formação da equipa", false, false, false, true],
      ["Triagem prioritária de pedidos", false, false, false, true],
      ["Personalização assistida do utilizador", false, false, false, true],
      ["Suporte remoto Hossidev para a Hossi360", false, false, false, true],
    ],
  },
];

function FeatureStatus({ value }) {
  if (value === "planned") {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs text-amber-700">
        <i className="fas fa-check text-[10px]" />
        Incluído · previsto
      </span>
    );
  }

  if (value) {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-700">
        <i className="fas fa-check text-[10px]" />
        Incluído
      </span>
    );
  }

  return <span className="text-sm text-gray-300">—</span>;
}

export default function PlanComparison() {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">
          Comparar funcionalidades e serviços
        </h2>

        <p className="mt-1 text-sm text-muted">
          Consulte o que está incluído em cada plano.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] border-collapse text-left">
            <thead>
              <tr className="border-b border-gray-200 bg-background">
                <th className="sticky left-0 z-10 min-w-[260px] bg-background px-5 py-4 text-xs font-semibold text-gray-700">
                  Incluído no plano
                </th>

                {["Gratuito", "Essencial", "Equipa", "Empresarial"].map(
                  (plan) => (
                    <th
                      key={plan}
                      className="min-w-[135px] px-4 py-4 text-center text-xs font-semibold text-gray-700"
                    >
                      {plan}
                    </th>
                  )
                )}
              </tr>
            </thead>

            <tbody>
              {comparisonRows.map((group) => (
                <>
                  <tr key={group.category}>
                    <td
                      colSpan={5}
                      className="border-y border-gray-100 bg-gray-50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-brand-900"
                    >
                      {group.category}
                    </td>
                  </tr>

                  {group.items.map((item) => (
                    <tr
                      key={item[0]}
                      className="border-b border-gray-100 last:border-0 hover:bg-background/40"
                    >
                      <td className="sticky left-0 bg-white px-5 py-3.5 text-xs font-medium text-gray-700">
                        {item[0]}
                      </td>

                      {item.slice(1).map((value, index) => (
                        <td
                          key={index}
                          className="px-4 py-3.5 text-center"
                        >
                          <FeatureStatus value={value} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs leading-5 text-muted">
        Os módulos assinalados como previstos fazem parte da evolução do plano.
        A disponibilização será comunicada.
      </p>
    </section>
  );
}