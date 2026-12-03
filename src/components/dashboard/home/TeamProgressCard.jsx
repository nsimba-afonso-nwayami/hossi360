export default function TeamProgressCard({
  percentage,
  completed,
  remaining,
  total,
}) {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const progressOffset =
    circumference - (Math.min(Math.max(percentage, 0), 100) / 100) * circumference;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-brand-900">
          Progresso da equipa
        </h2>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-900/5 text-brand-700">
          <i className="fas fa-chart-pie text-base" />
        </div>
      </div>

      {/* Progresso circular */}
      <div className="mt-6 flex flex-col items-center rounded-lg bg-brand-900/[0.04] px-4 py-6">
        <p className="mb-4 text-xs font-medium text-muted">
          Visão actual
        </p>

        <div className="relative h-36 w-36">
          <svg
            viewBox="0 0 100 100"
            className="h-full w-full -rotate-90"
            aria-label={`Progresso da equipa: ${percentage}%`}
            role="img"
          >
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="8"
            />

            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#315E09"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={progressOffset}
              className="transition-all duration-700"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold tracking-tight text-brand-900">
              {percentage}%
            </span>

            <span className="mt-1 text-[10px] font-medium text-muted">
              Concluído
            </span>
          </div>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="mt-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-600" />
            <span className="text-sm text-gray-600">
              Concluídas
            </span>
          </div>

          <span className="text-sm font-semibold text-gray-800">
            {completed}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-gray-400" />
            <span className="text-sm text-gray-600">
              Restantes
            </span>
          </div>

          <span className="text-sm font-semibold text-gray-800">
            {remaining}
          </span>
        </div>
      </div>

      {/* Informação adicional */}
      <div className="mt-5 border-t border-gray-100 pt-4">
        <p className="text-xs font-medium text-gray-700">
          {total} actividades no total
        </p>

        <p className="mt-2 text-xs leading-5 text-muted">
          Conclusão calculada a partir dos estados das actividades.
        </p>
      </div>
    </div>
  );
}
