import { useMemo, useState } from "react";

import Button from "../../components/ui/Button";

import SupportFilters from "../../components/dashboard/support/SupportFilters";
import SupportList from "../../components/dashboard/support/SupportList";
import NewSupportRequestModal from "../../components/dashboard/support/NewSupportRequestModal";

export default function SuporteInterno() {
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const [onlyMyRequests, setOnlyMyRequests] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesSearch =
        request.subject.toLowerCase().includes(search.toLowerCase()) ||
        request.description.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = !status || request.status === status;

      const matchesCategory = !category || request.category === category;

      const matchesOwner = !onlyMyRequests || request.owner === "Nsimba Afonso";

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory &&
        matchesOwner
      );
    });
  }, [requests, search, status, category, onlyMyRequests]);

  const handleCreateRequest = (formData) => {
    const newRequest = {
      id: Date.now(),
      ...formData,
      status: "aberto",
      destination: formData.department,
      owner: "Nsimba Afonso",
    };

    setRequests((current) => [newRequest, ...current]);
  };

  return (
    <>
      <title>Suporte interno | Hossi360</title>

      <div className="space-y-8">
        {/* Cabeçalho */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-700">
              Pedidos e compras
            </span>

            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl">
              Suporte interno
            </h1>

            <p className="mt-2 text-sm text-muted">
              Registe e acompanhe pedidos de apoio aos departamentos.
            </p>
          </div>

          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() => setIsModalOpen(true)}
          >
            <i className="fas fa-plus mr-2 text-xs" />
            Novo pedido
          </Button>
        </div>

        {/* Informação sobre prazos */}
        <div className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50/70 p-4">
          <i className="fas fa-clock mt-0.5 text-amber-600" />

          <p className="text-xs leading-5 text-amber-900">
            O prazo solicitado é indicativo; o gestor confirma o prazo de
            atendimento. Atrasos usam a data de Angola.
          </p>
        </div>

        {/* Filtros */}
        <SupportFilters
          search={search}
          onSearchChange={setSearch}
          status={status}
          onStatusChange={setStatus}
          category={category}
          onCategoryChange={setCategory}
          onlyMyRequests={onlyMyRequests}
          onOnlyMyRequestsChange={setOnlyMyRequests}
        />

        {/* Lista */}
        <SupportList requests={filteredRequests} />

        {/* Modal */}
        <NewSupportRequestModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreateRequest}
        />
      </div>
    </>
  );
}