export default function DepartmentCard({
  name,
  activities,
}) {
  return (
    <div className="cursor-pointer rounded-lg border border-gray-100 p-4 transition-colors duration-200 hover:border-gray-200 hover:bg-background">
      <h3 className="text-sm font-medium text-gray-800">
        {name}
      </h3>

      <p className="mt-1 text-xs text-muted">
        {activities} {activities === 1 ? "actividade" : "actividades"}
      </p>
    </div>
  );
}
