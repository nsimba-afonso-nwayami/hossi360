export default function PlanRequests() {
  return (
    <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="border-b border-gray-100 px-5 py-4">
        <h2 className="text-base font-semibold text-gray-900">
          Pedidos e pagamentos
        </h2>

        <p className="mt-1 text-xs text-muted">
          Consulte os pedidos e pagamentos associados ao plano da empresa.
        </p>
      </div>

      <div className="flex flex-col items-center px-5 py-14 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background text-muted">
          <i className="fas fa-receipt text-lg" />
        </div>

        <h3 className="mt-4 text-sm font-semibold text-gray-800">
          Ainda não existem pedidos nesta empresa.
        </h3>

        <p className="mt-1 max-w-sm text-xs leading-5 text-muted">
          Quando existirem pedidos ou pagamentos associados ao plano, serão
          apresentados nesta área.
        </p>
      </div>
    </section>
  );
}