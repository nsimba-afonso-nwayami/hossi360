const passos = [
  {
    titulo: "Criar uma conta",
    descricao:
      "Registe-se no Hossi360 e tenha acesso à plataforma de gestão de atividades.",
    icone: "fas fa-user-plus",
  },
  {
    titulo: "Configurar a organização",
    descricao:
      "Prepare o espaço de trabalho e configure as informações da sua organização.",
    icone: "fas fa-building",
  },
  {
    titulo: "Criar atividades",
    descricao:
      "Registe atividades, defina responsáveis, estabeleça prazos e organize prioridades.",
    icone: "fas fa-list-check",
  },
  {
    titulo: "Acompanhar o progresso",
    descricao:
      "Consulte o estado das atividades e acompanhe o trabalho desenvolvido pela equipa.",
    icone: "fas fa-chart-line",
  },
];

export default function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      className="bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
            Como funciona o Hossi360?
          </h2>

          <p className="mt-4 text-base leading-7 text-muted">
            Comece a organizar o trabalho da sua organização em poucos passos.
            Conheça o processo.
          </p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Imagem */}
          <div className="group overflow-hidden rounded-xl">
            <img
              src="/img/comofunciona.png"
              alt="Como funciona a plataforma Hossi360"
              className="h-full min-h-[350px] w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
            />
          </div>

          {/* Passos */}
          <div className="divide-y divide-gray-200">
            {passos.map((passo) => (
              <div
                key={passo.titulo}
                className="flex gap-5 py-6 first:pt-0 last:pb-0"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-500/10 text-brand-700 transition-colors duration-300 hover:bg-brand-500 hover:text-white">
                  <i className={`${passo.icone} text-lg`} />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-brand-900">
                    {passo.titulo}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-muted">
                    {passo.descricao}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
