const beneficios = [
  {
    titulo: "Organização",
    descricao:
      "Centralize atividades, tarefas e responsabilidades num único espaço.",
    icone: "fas fa-layer-group",
  },
  {
    titulo: "Produtividade",
    descricao:
      "Simplifique processos e ajude a sua equipa a trabalhar com mais eficiência.",
    icone: "fas fa-chart-line",
  },
  {
    titulo: "Colaboração",
    descricao:
      "Facilite a comunicação e mantenha todos alinhados com os objetivos.",
    icone: "fas fa-users",
  },
  {
    titulo: "Acompanhamento",
    descricao:
      "Monitorize o progresso das atividades e acompanhe os resultados.",
    icone: "fas fa-tasks",
  },
];

export default function Beneficios() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {beneficios.map((beneficio) => (
            <div
              key={beneficio.titulo}
              className="group flex flex-col items-center rounded-lg border border-transparent p-6 text-center transition-all duration-500 ease-in-out hover:-translate-y-1 hover:border-brand-500 hover:shadow-lg"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-brand-500/10 text-brand-700 transition-all duration-500 ease-in-out group-hover:bg-brand-500 group-hover:text-white">
                <i
                  className={`${beneficio.icone} text-xl transition-transform duration-500 ease-in-out group-hover:scale-110`}
                  aria-hidden="true"
                />
              </div>

              <h3 className="text-lg font-bold text-brand-900">
                {beneficio.titulo}
              </h3>

              <p className="mt-3 max-w-xs text-sm leading-7 text-muted">
                {beneficio.descricao}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
