import { useMemo, useState } from "react";

import Button from "../../components/ui/Button";

import PurchaseTabs from "../../components/dashboard/purchases/PurchaseTabs";
import PurchaseFilters from "../../components/dashboard/purchases/PurchaseFilters";
import PurchaseList from "../../components/dashboard/purchases/PurchaseList";
import NewPurchaseModal from "../../components/dashboard/purchases/NewPurchaseModal";

const suppliers = ["ZAP FIBRA"];

const costCenters = [
  { code: "0001", name: "SEDE" },
  { code: "0002", name: "Kizomba" },
];

export default function Compras() {
  const [activeTab, setActiveTab] = useState("nsad");
  const [purchases, setPurchases] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredPurchases = useMemo(() => {
    return purchases.filter((purchase) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        purchase.subject.toLowerCase().includes(searchValue) ||
        purchase.requester.toLowerCase().includes(searchValue);

      const matchesStatus = !status || purchase.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [purchases, search, status]);

  const handleSaveDraft = (formData) => {
    const newPurchase = {
      id: Date.now(),
      reference: "",
      requester: "Nsimba Afonso",
      department: formData.department,
      total: formData.total,
      currency: formData.currency,
      status: "Rascunho",
      date: new Intl.DateTimeFormat("pt-PT").format(new Date()),
      ...formData,
    };

    setPurchases((current) => [newPurchase, ...current]);
  };

  return (
    <>
      <title>Compras e aprovisionamento | Hossi360</title>

      <div className="space-y-8">
        {/* Cabeçalho */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-700">
              Pedidos e compras
            </span>

            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl">
              Compras e aprovisionamento
            </h1>

            <p className="mt-2 text-sm text-muted">
              Prepare e acompanhe as solicitações de aquisição da empresa.
            </p>
          </div>

          {activeTab === "nsad" && (
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => setIsModalOpen(true)}
            >
              <i className="fas fa-plus mr-2 text-xs" />
              Nova NSAD
            </Button>
          )}
        </div>

        {/* Preparação de compras */}
        <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-900/10 text-brand-900">
              <i className="fas fa-clipboard-check text-lg" />
            </div>

            <div>
              <h2 className="text-base font-semibold text-gray-900">
                Preparação de compras
              </h2>
              <p className="mt-1 text-xs text-muted">
                Estado de preparação dos recursos necessários às solicitações.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-lg bg-green-50/70 p-4">
              <i className="fas fa-check-circle text-green-600" />
              <span className="text-sm text-gray-700">
                Centro de custo disponível.
              </span>
            </div>

            <div className="flex items-center gap-3 rounded-lg bg-green-50/70 p-4">
              <i className="fas fa-check-circle text-green-600" />
              <span className="text-sm text-gray-700">
                Fornecedores disponíveis.
              </span>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-amber-100 bg-amber-50/70 p-4">
            <div className="flex items-start gap-3">
              <i className="fas fa-shield-alt mt-0.5 text-amber-600" />

              <p className="text-xs leading-5 text-amber-900">
                Antes de submeter, será necessário outro aprovador final
                autorizado. O solicitante não aprova o próprio pedido.
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-5 text-muted">
            Peça ao administrador da empresa para preparar os cadastros e as
            autorizações. A sua conta mantém acesso às solicitações permitidas.
          </p>
        </section>

        {/* Informação sobre o processo */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
          <i className="fas fa-info-circle mt-0.5 text-blue-600" />

          <p className="text-xs leading-5 text-blue-900">
            Proformas, comparação e aprovações ligadas à ordem de compra.
            Registe as entregas em Recepções de compras e a liquidação em
            Contas e reconciliação. A aprovação não executa pagamentos.
          </p>
        </div>

        {/* Separadores */}
        <PurchaseTabs
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {/* Conteúdo NSAD */}
        {activeTab === "nsad" && (
          <div className="space-y-5">
            <PurchaseFilters
              search={search}
              onSearchChange={setSearch}
              status={status}
              onStatusChange={setStatus}
            />

            <PurchaseList purchases={filteredPurchases} />
          </div>
        )}

        {/* Conteúdo Fornecedores */}
        {activeTab === "suppliers" && (
          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="border-b border-gray-100 px-5 py-4">
              <h2 className="text-base font-semibold text-gray-900">
                Fornecedores disponíveis
              </h2>
              <p className="mt-1 text-xs text-muted">
                Fornecedores actualmente apresentados na preparação de compras.
              </p>
            </div>

            <div className="divide-y divide-gray-100">
              {suppliers.map((supplier) => (
                <div
                  key={supplier}
                  className="flex items-center gap-3 px-5 py-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-900/10 text-brand-900">
                    <i className="fas fa-truck" />
                  </div>

                  <span className="text-sm font-medium text-gray-800">
                    {supplier}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Conteúdo Centros de custo */}
        {activeTab === "cost-centers" && (
          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="border-b border-gray-100 px-5 py-4">
              <h2 className="text-base font-semibold text-gray-900">
                Centros de custo disponíveis
              </h2>
              <p className="mt-1 text-xs text-muted">
                Centros de custo disponíveis para associar às solicitações.
              </p>
            </div>

            <div className="divide-y divide-gray-100">
              {costCenters.map((center) => (
                <div
                  key={center.code}
                  className="flex items-center gap-3 px-5 py-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-900/10 text-brand-900">
                    <i className="fas fa-building" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      {center.code}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      {center.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Modal Nova NSAD */}
        <NewPurchaseModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveDraft}
        />
      </div>
    </>
  );
}