import { useState } from "react";
import ButtonLink from "../ui/ButtonLink";

const planos = [
  {
    nome: "Gratuito",
    descricao:
      "Para começar a organizar as atividades da sua organização.",
    precos: {
      mensal: "0",
      trimestral: "0",
      semestral: "0",
      anual: "0",
    },
    pessoas: "3 pessoas",
    armazenamento: "1 GB",
    destaque: false,
    funcionalidades: [
      "Gestão básica de atividades",
      "Gestão de tarefas",
      "Acompanhamento de progresso",
      "Acesso limitado aos recursos",
    ],
  },
  {
    nome: "Essencial",
    descricao:
      "Para pequenas organizações que procuram mais organização.",
    precos: {
      mensal: "9.900",
      trimestral: "28.215",
      semestral: "53.460",
      anual: "95.040",
    },
    pessoas: "10 pessoas",
    armazenamento: "10 GB",
    destaque: false,
    funcionalidades: [
      "Gestão de atividades e tarefas",
      "Organização de equipas",
      "Planeamento e prazos",
      "Relatórios básicos",
      "Notificações",
    ],
  },
  {
    nome: "Profissional",
    descricao:
      "Para equipas que precisam de maior capacidade e controlo.",
    precos: {
      mensal: "19.900",
      trimestral: "56.715",
      semestral: "107.460",
      anual: "191.040",
    },
    pessoas: "30 pessoas",
    armazenamento: "50 GB",
    destaque: true,
    funcionalidades: [
      "Todas as funcionalidades do Essencial",
      "Gestão avançada de projetos",
      "Relatórios e indicadores",
      "Maior capacidade de armazenamento",
      "Mais colaboradores",
      "Acompanhamento avançado",
    ],
  },
  {
    nome: "Empresarial",
    descricao:
      "Para organizações com equipas maiores e necessidades avançadas.",
    precos: {
      mensal: "39.900",
      trimestral: "113.715",
      semestral: "215.460",
      anual: "383.040",
    },
    pessoas: "100 pessoas",
    armazenamento: "200 GB",
    destaque: false,
    funcionalidades: [
      "Todas as funcionalidades do Profissional",
      "Maior capacidade de armazenamento",
      "Suporte a mais colaboradores",
      "Gestão abrangente de atividades",
      "Maior capacidade operacional",
      "Suporte prioritário",
    ],
  },
];

const periodos = [
  { valor: "mensal", label: "Mensal" },
  { valor: "trimestral", label: "Trimestral" },
  { valor: "semestral", label: "Semestral" },
  { valor: "anual", label: "Anual" },
];

const nomesPeriodos = {
  mensal: "mês",
  trimestral: "trimestre",
  semestral: "semestre",
  anual: "ano",
};

export default function Planos() {
  const [periodo, setPeriodo] = useState("mensal");

  return (
    <section id="planos" className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Cabeçalho */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
            Escolha o plano ideal para a sua organização
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted">
            Comece gratuitamente e escolha um plano com a capacidade
            necessária para acompanhar o crescimento da sua organização.
          </p>
        </div>

        {/* Seletor de período */}
        <div className="mb-12 flex justify-center">
          <div className="flex flex-wrap justify-center rounded-lg border border-gray-200 bg-white p-1">
            {periodos.map((item) => (
              <button
                key={item.valor}
                type="button"
                onClick={() => setPeriodo(item.valor)}
                aria-pressed={periodo === item.valor}
                className={`cursor-pointer rounded-md px-4 py-2.5 text-sm font-medium transition-all duration-300 ${
                  periodo === item.valor
                    ? "bg-brand-900 text-white"
                    : "text-muted hover:bg-background hover:text-brand-900"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cartões dos planos */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {planos.map((plano) => (
            <div
              key={plano.nome}
              className={`relative flex flex-col rounded-lg border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                plano.destaque
                  ? "border-brand-500 shadow-md"
                  : "border-gray-200 hover:border-brand-500"
              }`}
            >
              {/* Destaque */}
              {plano.destaque && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-500 px-4 py-1 text-xs font-semibold text-white">
                  Mais escolhido
                </span>
              )}

              {/* Nome e descrição */}
              <div>
                <h3 className="text-xl font-bold text-brand-900">
                  {plano.nome}
                </h3>

                <p className="mt-3 min-h-14 text-sm leading-6 text-muted">
                  {plano.descricao}
                </p>
              </div>

              {/* Preço dinâmico */}
              <div className="mt-7 border-b border-gray-200 pb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-sm font-medium text-muted">
                    Kz
                  </span>

                  <span
                    key={`${plano.nome}-${periodo}`}
                    className="text-3xl font-bold tracking-tight text-brand-900"
                  >
                    {plano.precos[periodo]}
                  </span>
                </div>

                <p className="mt-1 text-xs text-muted">
                  {plano.nome === "Gratuito"
                    ? "para sempre"
                    : `por ${nomesPeriodos[periodo]}`}
                </p>
              </div>

              {/* Capacidade */}
              <div className="grid grid-cols-2 gap-3 border-b border-gray-200 py-6">
                <div>
                  <i
                    className="fas fa-users text-brand-700"
                    aria-hidden="true"
                  />

                  <p className="mt-2 text-sm font-semibold text-brand-900">
                    {plano.pessoas}
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    Utilizadores
                  </p>
                </div>

                <div>
                  <i
                    className="fas fa-database text-brand-700"
                    aria-hidden="true"
                  />

                  <p className="mt-2 text-sm font-semibold text-brand-900">
                    {plano.armazenamento}
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    Armazenamento
                  </p>
                </div>
              </div>

              {/* Funcionalidades */}
              <div className="flex-1 py-6">
                <p className="mb-4 text-sm font-semibold text-brand-900">
                  Incluído neste plano
                </p>

                <div className="space-y-3">
                  {plano.funcionalidades.map((funcionalidade) => (
                    <div
                      key={funcionalidade}
                      className="flex items-start gap-3"
                    >
                      <i
                        className="fas fa-check mt-1 text-xs text-brand-500"
                        aria-hidden="true"
                      />

                      <span className="text-sm leading-6 text-muted">
                        {funcionalidade}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Botão */}
              <ButtonLink
                href="/register"
                variant={plano.destaque ? "primary" : "outline"}
                size="lg"
                fullWidth
              >
                {plano.nome === "Gratuito"
                  ? "Começar gratuitamente"
                  : "Escolher plano"}
              </ButtonLink>
            </div>
          ))}
        </div>

        {/* Nota informativa */}
        <p className="mt-8 text-center text-xs text-muted">
          Os preços, limites de utilização e condições apresentados são
          provisórios e poderão ser ajustados.
        </p>

      </div>
    </section>
  );
}
