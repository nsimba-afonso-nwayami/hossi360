import ActivityItem from "./ActivityItem";

export default function ActivityList({ activities }) {
  if (activities.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white px-5 py-14 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-900/5 text-brand-700">
          <i className="fas fa-list-check text-xl" />
        </div>

        <h3 className="mt-4 text-sm font-semibold text-gray-800">
          Nenhuma actividade encontrada
        </h3>

        <p className="mt-2 max-w-sm text-xs leading-5 text-muted">
          Não existem actividades que correspondam aos filtros seleccionados.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {activities.map((activity) => (
        <ActivityItem key={activity.id} activity={activity} />
      ))}
    </div>
  );
}