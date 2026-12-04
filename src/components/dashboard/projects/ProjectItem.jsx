const statusStyles = {
  Planeados: "bg-blue-50 text-blue-700",
  "Em curso": "bg-amber-50 text-amber-700",
  Suspensos: "bg-orange-50 text-orange-700",
  Concluídos: "bg-green-50 text-green-700",
  Cancelados: "bg-red-50 text-red-700",
  Arquivados: "bg-gray-100 text-gray-600",
};

export default function ProjectItem({ project }) {
  const statusStyle =
    statusStyles[project.status] || "bg-gray-100 text-gray-600";

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 transition-all duration-200 hover:border-brand-500/30 hover:shadow-md sm:p-6">
      <div className="flex flex-col gap-5">
        {/* Cabeçalho do projecto */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold leading-6 text-gray-900">
              {project.name}
            </h3>

            <p className="mt-1 text-xs text-muted">
              {project.department || "Sem departamento"}
            </p>
          </div>

          <span
            className={`inline-flex w-fit shrink-0 items-center rounded-full px-3 py-1 text-[11px] font-semibold ${statusStyle}`}
          >
            {project.status}
          </span>
        </div>

        {/* Progresso */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-gray-600">
              Progresso do projecto
            </span>

            <span className="text-xs font-semibold text-brand-900">
              {project.progress}%
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-brand-700 transition-all duration-300"
              style={{
                width: `${Math.min(Math.max(project.progress, 0), 100)}%`,
              }}
            />
          </div>
        </div>

        {/* Informações */}
        <div className="grid grid-cols-1 gap-4 border-t border-gray-100 pt-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-muted">Responsável</p>
            <p className="mt-1 text-sm font-medium text-gray-800">
              {project.responsible || "Por atribuir"}
            </p>
          </div>

          <div>
            <p className="text-xs text-muted">Data de início</p>
            <p className="mt-1 text-sm font-medium text-gray-800">
              {project.startDate || "Não definida"}
            </p>
          </div>

          <div>
            <p className="text-xs text-muted">Prazo de conclusão</p>
            <p className="mt-1 text-sm font-medium text-gray-800">
              {project.deadline || "Não definido"}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}