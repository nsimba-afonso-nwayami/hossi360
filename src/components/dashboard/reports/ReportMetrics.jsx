import StatCard from "../StatCard";

const mainColors = {
  blue: "bg-blue-50 text-blue-700",
  green: "bg-green-50 text-green-700",
  amber: "bg-amber-50 text-amber-700",
  red: "bg-red-50 text-red-600",
};

function MetricDetail({ icon, title, value, description, color = "blue" }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium leading-5 text-muted">{title}</p>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-gray-900">
            {value}
          </p>
        </div>

        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
            mainColors[color] || mainColors.blue
          }`}
        >
          <i className={`${icon} text-sm`} />
        </div>
      </div>

      {description && (
        <p className="mt-3 text-xs leading-5 text-muted">{description}</p>
      )}
    </div>
  );
}

export default function ReportMetrics({
  total,
  completed,
  inProgress,
  overdue,
}) {
  const completionRate =
    total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total de actividades"
          value={total}
          description="Actividades no âmbito seleccionado"
          icon="fas fa-tasks"
          color="blue"
        />

        <StatCard
          title="Concluídas"
          value={completed}
          description={`${completionRate}% do total de actividades`}
          icon="fas fa-check-circle"
          color="green"
        />

        <StatCard
          title="Em curso"
          value={inProgress}
          description="Trabalho em execução"
          icon="fas fa-spinner"
          color="amber"
        />

        <StatCard
          title="Em atraso"
          value={overdue}
          description="Prazos que precisam de atenção"
          icon="fas fa-exclamation-triangle"
          color="red"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricDetail
          title="Cumprimento do prazo original"
          value="33%"
          description="Conclusões até à data original"
          icon="fas fa-calendar-check"
          color="green"
        />

        <MetricDetail
          title="Tempo previsto / registado"
          value="29h / 0h"
          description="Esforço estimado e contribuições individuais"
          icon="fas fa-clock"
          color="blue"
        />

        <MetricDetail
          title="Reprogramações aprovadas"
          value="0"
          description="Actividades com histórico de alteração"
          icon="fas fa-calendar-alt"
          color="amber"
        />

        <MetricDetail
          title="Concluídas após reprogramação"
          value="0"
          description="Dentro do novo prazo aprovado"
          icon="fas fa-check-double"
          color="green"
        />

        <MetricDetail
          title="Bloqueadas"
          value="0"
          description="Impedimentos registados"
          icon="fas fa-ban"
          color="red"
        />

        <MetricDetail
          title="Em revisão"
          value="0"
          description="Entregas à espera de validação"
          icon="fas fa-clipboard-check"
          color="blue"
        />
      </div>
    </div>
  );
}
