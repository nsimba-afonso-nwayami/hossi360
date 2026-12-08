export default function PlanOverview() {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-900/10 text-brand-900">
          <i className="fas fa-crown text-lg" />
        </div>

        <div>
          <h2 className="text-base font-semibold text-gray-900">
            Plano actual
          </h2>
          <p className="mt-1 text-xs text-muted">
            Condições e evolução do serviço
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-4 text-sm leading-6 text-gray-600">
        <p>
          Condições anteriores preservadas. A migração será comunicada antes
          de iniciar o prazo de demonstração.
        </p>

        <p>
          Os módulos identificados como previstos integram a evolução do plano;
          a sua disponibilização será comunicada. Os serviços de apoio crescem
          com o plano. O suporte remoto Hossidev é exclusivo do Empresarial.
        </p>
      </div>

      <a
        href="https://atividade.hossidev.com/?termos=1"
        target="_blank"
        rel="noreferrer"
        className="mt-5 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-brand-900 transition-colors hover:text-brand-700"
      >
        <i className="fas fa-file-contract text-xs" />
        Termos e Condições
        <i className="fas fa-external-link-alt text-[10px]" />
      </a>
    </section>
  );
}