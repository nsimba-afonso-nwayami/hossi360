import { useMemo, useState } from "react";

import Button from "../../components/ui/Button";

import ServiceOrderTabs from "../../components/dashboard/service-orders/ServiceOrderTabs";
import ServiceOrderFilters from "../../components/dashboard/service-orders/ServiceOrderFilters";
import ServiceOrderList from "../../components/dashboard/service-orders/ServiceOrderList";
import ClientsList from "../../components/dashboard/service-orders/ClientsList";
import EquipmentList from "../../components/dashboard/service-orders/EquipmentList";

import NewServiceOrderModal from "../../components/dashboard/service-orders/NewServiceOrderModal";
import ClientModal from "../../components/dashboard/service-orders/ClientModal";
import EquipmentModal from "../../components/dashboard/service-orders/EquipmentModal";

const initialOrders = [
  {
    id: 1,
    number: "OS-2026-00004",
    title: "Suporte tecnico- Isabel Borges",
    client: "GWIC",
    location: "Remota",
    status: "Por iniciar",
    responsible: "Dionísio Francisco",
  },
];

const initialClients = [
  {
    id: 1,
    name: "GWIC",
    contact: "Yolanda Sambo",
    location: "Remota",
    phone: "",
    email: "",
  },
];

const initialEquipment = [];

export default function OrdensServico() {
  const [activeTab, setActiveTab] = useState("ordens");

  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isEquipmentModalOpen, setIsEquipmentModalOpen] = useState(false);

  const [selectedClient, setSelectedClient] = useState(null);

  const [clients, setClients] = useState(initialClients);
  const [equipment, setEquipment] = useState(initialEquipment);

  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("todos");

  const orders = initialOrders;

  // Filtragem das ordens
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        order.number.toLowerCase().includes(searchValue) ||
        order.title.toLowerCase().includes(searchValue) ||
        order.client.toLowerCase().includes(searchValue);

      const matchesStatus =
        selectedStatus === "todos" || order.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, selectedStatus]);

  // Limpar filtros
  const handleClearFilters = () => {
    setSearch("");
    setSelectedStatus("todos");
  };

  // Consultar cliente
  const handleConsultClient = (client) => {
    setSelectedClient(client);
  };

  // Guardar cliente
  const handleSaveClient = (clientData) => {
    const newClient = {
      id: Date.now(),
      ...clientData,
    };

    setClients((currentClients) => [...currentClients, newClient]);
    setIsClientModalOpen(false);
  };

  // Guardar equipamento
  const handleSaveEquipment = (equipmentData) => {
    const newEquipment = {
      id: Date.now(),
      ...equipmentData,
    };

    setEquipment((currentEquipment) => [
      ...currentEquipment,
      newEquipment,
    ]);

    setIsEquipmentModalOpen(false);
  };

  return (
    <>
      <title>Ordens de Serviço | Hossi360</title>

      <div className="space-y-7">
        {/* Cabeçalho */}
        <section className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-brand-900 sm:text-2xl">
              Ordens de Serviço
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Gestão e acompanhamento das intervenções técnicas, clientes e
              equipamentos.
            </p>
          </div>

          {activeTab === "ordens" && (
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => setIsOrderModalOpen(true)}
              className="w-full shrink-0 sm:w-auto"
            >
              <i className="fas fa-plus mr-2 text-xs" />
              Nova ordem
            </Button>
          )}

          {activeTab === "clientes" && (
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => setIsClientModalOpen(true)}
              className="w-full shrink-0 sm:w-auto"
            >
              <i className="fas fa-plus mr-2 text-xs" />
              Cadastrar cliente
            </Button>
          )}

          {activeTab === "equipamentos" && (
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => setIsEquipmentModalOpen(true)}
              className="w-full shrink-0 sm:w-auto"
            >
              <i className="fas fa-plus mr-2 text-xs" />
              Registar equipamento
            </Button>
          )}
        </section>

        {/* Separadores */}
        <section className="rounded-xl border border-gray-200 bg-white px-4 pt-2 sm:px-6">
          <ServiceOrderTabs
            activeTab={activeTab}
            onChange={setActiveTab}
            counts={{
              ordens: orders.length,
              clientes: clients.length,
              equipamentos: equipment.length,
            }}
          />
        </section>

        {/* Conteúdo dos separadores */}
        {activeTab === "ordens" && (
          <div className="space-y-6">
            <ServiceOrderFilters
              search={search}
              setSearch={setSearch}
              selectedStatus={selectedStatus}
              setSelectedStatus={setSelectedStatus}
              onClear={handleClearFilters}
            />

            <section>
              <div className="mb-5">
                <h2 className="text-base font-semibold text-brand-900">
                  Ordens de serviço
                </h2>

                <p className="mt-1 text-xs text-muted">
                  {filteredOrders.length}{" "}
                  {filteredOrders.length === 1
                    ? "ordem encontrada"
                    : "ordens encontradas"}
                </p>
              </div>

              <ServiceOrderList orders={filteredOrders} />
            </section>
          </div>
        )}

        {activeTab === "clientes" && (
          <section className="space-y-5">
            <div>
              <h2 className="text-base font-semibold text-brand-900">
                Clientes
              </h2>

              <p className="mt-1 text-xs leading-5 text-muted">
                Consulte e registe os clientes associados às intervenções
                técnicas.
              </p>
            </div>

            <ClientsList
              clients={clients}
              onConsult={handleConsultClient}
            />
          </section>
        )}

        {activeTab === "equipamentos" && (
          <section className="space-y-5">
            <div>
              <h2 className="text-base font-semibold text-brand-900">
                Equipamentos
              </h2>

              <p className="mt-1 text-xs leading-5 text-muted">
                Registe e consulte os equipamentos associados aos clientes e
                às ordens de serviço.
              </p>
            </div>

            <EquipmentList equipment={equipment} />
          </section>
        )}

        {/* Aviso de funcionamento offline */}
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-start gap-3">
            <i className="fas fa-wifi mt-0.5 text-amber-700" />

            <p className="text-xs leading-5 text-amber-900">
              Sem Internet, pode guardar a execução técnica de ordens existentes
              no cofre cifrado. Novas ordens, atribuições e alterações do estado
              requerem ligação. As evidências ficam na própria ordem.
            </p>
          </div>
        </div>
      </div>

      {/* Modal de nova ordem */}
      <NewServiceOrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
      />

      {/* Modal de cadastro de cliente */}
      <ClientModal
        isOpen={isClientModalOpen}
        onClose={() => setIsClientModalOpen(false)}
        onSave={handleSaveClient}
      />

      {/* Modal de consulta do cliente */}
      <ClientModal
        isOpen={Boolean(selectedClient)}
        onClose={() => setSelectedClient(null)}
        client={selectedClient}
      />

      {/* Modal de registo de equipamento */}
      <EquipmentModal
        isOpen={isEquipmentModalOpen}
        onClose={() => setIsEquipmentModalOpen(false)}
        onSave={handleSaveEquipment}
        clients={clients}
      />
    </>
  );
}
