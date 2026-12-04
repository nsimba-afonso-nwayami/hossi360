import ServiceOrderItem from "./ServiceOrderItem";

export default function ServiceOrderList({ orders }) {
  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white px-5 py-14 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-900/5 text-brand-700">
          <i className="fas fa-clipboard-list text-xl" />
        </div>

        <h3 className="mt-4 text-sm font-semibold text-gray-800">
          Nenhuma ordem encontrada
        </h3>

        <p className="mt-2 max-w-sm text-xs leading-5 text-muted">
          Não existem ordens de serviço que correspondam aos filtros
          seleccionados.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <ServiceOrderItem key={order.id} order={order} />
      ))}
    </div>
  );
}