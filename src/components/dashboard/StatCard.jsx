const colorStyles = {
  blue: "bg-blue-50 text-blue-700",
  green: "bg-green-50 text-green-700",
  amber: "bg-amber-50 text-amber-700",
  red: "bg-red-50 text-red-600",
};

export default function StatCard({
  title,
  value,
  description,
  icon,
  color = "blue",
}) {
  const iconStyle = colorStyles[color] || colorStyles.blue;

  return (
    <div className="group rounded-xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/30 hover:shadow-lg sm:p-6">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-sm font-medium text-muted">
          {title}
        </h3>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${iconStyle} transition-transform duration-300 group-hover:scale-105`}
        >
          <i className={`${icon} text-lg`} />
        </div>
      </div>

      {/* Valor */}
      <div className="mt-6">
        <p className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
          {value}
        </p>

        <p className="mt-3 text-xs leading-5 text-muted">
          {description}
        </p>
      </div>
    </div>
  );
}