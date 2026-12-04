const statusStyles = {
  "Por iniciar": "bg-gray-100 text-gray-700",
  "Em curso": "bg-blue-50 text-blue-700",
  Bloqueado: "bg-red-50 text-red-700",
  "Em revisão": "bg-amber-50 text-amber-700",
  Concluído: "bg-green-50 text-green-700",
  Cancelado: "bg-gray-100 text-gray-500",
};

export default function PlanStatusBadge({ status }) {
  const style = statusStyles[status] || "bg-gray-100 text-gray-600";

  return (
    <span
      className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-[11px] font-semibold ${style}`}
    >
      {status}
    </span>
  );
}