import PlanOverview from "../../components/dashboard/planns/PlanOverview";
import PlanCard from "../../components/dashboard/planns/PlanCard";
import PlanComparison from "../../components/dashboard/planns/PlanComparison";
import PlanRequests from "../../components/dashboard/planns/PlanRequests";

const sharedFeatures = [
  "Planos e actividades",
  "Reuniões e calendário",
  "Suporte interno",
];

const extendedFeatures = [
  ...sharedFeatures,
  "Documentos",
  "Ordens de serviço",
  "Projectos",
  "Compras e aprovisionamento",
];

const completeFeatures = [
  ...extendedFeatures,
  "Correio integrado",
  "Produtividade",
  "Pagamentos mensais",
  "Stock",
  "Património",
  "Finanças",
  "Frota",
  "Combustível",
  "Automatizações",
  "Aplicações desktop",
  "Aplicações móveis",
  "Conferência e colaboração",
  "Assistência remota integrada",
];

const plans = [
  {
    name: "Gratuito / Demo",
    freeLabel: "30 dias gratuitos",
    freeDescription: "Sem conversão automática",
    users: 12,
    storage: "1 GB de armazenamento",
    features: [
      ...completeFeatures.slice(0, 16).map((name) => ({ name })),
      { name: "Aplicações desktop", planned: true },
      { name: "Aplicações móveis", planned: true },
      { name: "Conferência e colaboração" },
      { name: "Assistência remota integrada", planned: true },
    ],
    support: ["Guias de utilização"],
  },
  {
    name: "Essencial",
    originalPrice: "25 000,00 Kz",
    price: "10 000,00 Kz",
    promotion: true,
    period: "/ mês",
    priceDescription: "por empresa · impostos incluídos",
    users: 6,
    storage: "5 GB de armazenamento",
    features: sharedFeatures.map((name) => ({ name })),
    support: ["Guias de utilização", "Suporte por e-mail"],
  },
  {
    name: "Equipa",
    originalPrice: "65 000,00 Kz",
    price: "30 000,00 Kz",
    promotion: true,
    period: "/ mês",
    priceDescription: "por empresa · impostos incluídos",
    users: 15,
    storage: "25 GB de armazenamento",
    features: extendedFeatures.map((name) => ({ name })),
    support: [
      "Guias de utilização",
      "Suporte por e-mail",
      "Orientações de configuração",
      "Materiais de formação",
    ],
  },
  {
    name: "Empresarial",
    originalPrice: "150 000,00 Kz",
    price: "80 000,00 Kz",
    promotion: true,
    period: "/ mês",
    priceDescription: "por empresa · impostos incluídos",
    users: 40,
    storage: "100 GB de armazenamento",
    highlight: true,
    features: [
      ...completeFeatures.slice(0, 16).map((name) => ({ name })),
      { name: "Aplicações desktop", planned: true },
      { name: "Aplicações móveis", planned: true },
      { name: "Conferência e colaboração" },
      { name: "Assistência remota integrada", planned: true },
    ],
    support: [
      "Guias de utilização",
      "Suporte por e-mail",
      "Orientações de configuração",
      "Materiais de formação",
      "Implantação acompanhada",
      "Formação da equipa",
      "Triagem prioritária de pedidos",
      "Personalização assistida do utilizador",
      "Suporte remoto Hossidev para a Hossi360",
    ],
    description: "Mais de 40 utilizadores mediante proposta.",
  },
];

export default function PlanosSuporte() {
  return (
    <>
      <title>Plano e suporte | Hossi360</title>

      <div className="space-y-8">
        {/* Cabeçalho */}
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-700">
            Conta e suporte
          </span>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl">
            Plano e suporte
          </h1>

          <p className="mt-2 text-sm text-muted">
            Consulte as condições, funcionalidades e serviços de apoio
            disponíveis nos planos Hossi360.
          </p>
        </div>

        {/* Plano actual */}
        <PlanOverview />

        {/* Planos disponíveis */}
        <section className="space-y-5">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Planos disponíveis
            </h2>

            <p className="mt-1 text-sm text-muted">
              Conheça os limites, funcionalidades e serviços de apoio de cada
              modalidade.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-4">
            {plans.map((plan) => (
              <PlanCard key={plan.name} plan={plan} />
            ))}
          </div>

          <p className="text-xs leading-5 text-muted">
            No plano Empresarial, mais de 40 utilizadores estão disponíveis
            mediante proposta.
          </p>
        </section>

        {/* Comparação */}
        <PlanComparison />

        {/* Pedidos e pagamentos */}
        <PlanRequests />
      </div>
    </>
  );
}