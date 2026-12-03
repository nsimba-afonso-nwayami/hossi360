const funcionalidades = [
  {
    titulo: "Gestão de atividades",
    descricao:
      "Registe, organize e acompanhe as atividades da sua organização num único espaço.",
    icone: "fas fa-list-check",
  },
  {
    titulo: "Gestão de tarefas",
    descricao:
      "Distribua tarefas, defina responsáveis e acompanhe a execução do trabalho.",
    icone: "fas fa-tasks",
  },
  {
    titulo: "Gestão de projetos",
    descricao:
      "Organize projetos, acompanhe as etapas e mantenha os objetivos definidos.",
    icone: "fas fa-diagram-project",
  },
  {
    titulo: "Gestão de equipas",
    descricao:
      "Organize os colaboradores e facilite a distribuição de responsabilidades.",
    icone: "fas fa-users",
  },
  {
    titulo: "Planeamento",
    descricao:
      "Organize atividades, estabeleça prioridades e mantenha os prazos sob controlo.",
    icone: "fas fa-calendar-days",
  },
  {
    titulo: "Acompanhamento",
    descricao:
      "Acompanhe o estado das atividades e tenha uma visão clara do progresso.",
    icone: "fas fa-chart-line",
  },
  {
    titulo: "Notificações",
    descricao:
      "Mantenha-se informado sobre atualizações e acontecimentos relevantes.",
    icone: "fas fa-bell",
  },
  {
    titulo: "Relatórios e indicadores",
    descricao:
      "Consulte informações organizadas para analisar o desempenho das atividades.",
    icone: "fas fa-chart-column",
  },
];

export default function Funcionalidades() {
  return (
    <section
      id="funcionalidades"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
            Tudo o que precisa para gerir as suas atividades
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted">
            Reúna as ferramentas essenciais para organizar o trabalho,
            coordenar equipas e acompanhar os resultados da sua organização.
          </p>
        </div>

        {/* Grelha de funcionalidades */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {funcionalidades.map((funcionalidade) => (
            <div
              key={funcionalidade.titulo}
              className="group flex flex-col items-center rounded-lg border border-gray-200 p-6 text-center transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-brand-500 hover:shadow-md"
            >
              {/* Ícone */}
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand-500/10 text-brand-700 transition-all duration-300 ease-in-out group-hover:bg-brand-500 group-hover:text-white">
                <i
                  className={`${funcionalidade.icone} text-xl transition-transform duration-300 ease-in-out group-hover:scale-110`}
                  aria-hidden="true"
                />
              </div>

              {/* Conteúdo */}
              <h3 className="text-lg font-bold text-brand-900">
                {funcionalidade.titulo}
              </h3>

              <p className="mt-3 max-w-xs text-sm leading-7 text-muted">
                {funcionalidade.descricao}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}