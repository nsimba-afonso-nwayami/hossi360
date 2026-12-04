import { useMemo, useState } from "react";

import Button from "../../components/ui/Button";
import PlanFilters from "../../components/dashboard/plans/PlanFilters";
import PlanList from "../../components/dashboard/plans/PlanList";
import NewPlanModal from "../../components/dashboard/plans/NewPlanModal";

const initialPlans = [
  {
    id: 1,
    title: "Reunião semanal com a equipa",
    period: "Mensal",
    responsible: "Jeny José",
    department: "Produção e Desenvolvimento",
    activities: 0,
    deadline: "02/01/2027",
    status: "Por iniciar",
  },
  {
    id: 2,
    title: "Finalização das Verificações Técnicas das Plataformas WeCiwa e Hossi360",
    period: "Mensal",
    responsible: "Nsimba Afonso",
    department: "Produção e Desenvolvimento",
    activities: 1,
    deadline: "31/12/2026",
    status: "Por iniciar",
  },
  {
    id: 3,
    title: "Finalizar as verificações técnicas e operacionais do aplicativo WeCiwa",
    period: "Mensal",
    responsible: "Jeny José",
    department: "Produção e Desenvolvimento",
    activities: 0,
    deadline: "31/12/2026",
    status: "Por iniciar",
  },
];

export default function Planos() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [selectedStatus, setSelectedStatus] = useState("todos");
  const [selectedDepartment, setSelectedDepartment] = useState("todos");

  const filteredPlans = useMemo(() => {
    return initialPlans.filter((plan) => {
      const matchesStatus =
        selectedStatus === "todos" || plan.status === selectedStatus;

      const matchesDepartment =
        selectedDepartment === "todos" ||
        plan.department === selectedDepartment;

      return matchesStatus && matchesDepartment;
    });
  }, [selectedStatus, selectedDepartment]);

  return (
    <>
      <title>Planos | Hossi360</title>

      <div className="space-y-8">
        {/* Cabeçalho */}
        <section className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-1 text-xs font-medium text-muted">
              Espaço de trabalho
            </p>

            <h1 className="text-xl font-bold tracking-tight text-brand-900 sm:text-2xl">
              Planos
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Do objectivo à execução, com clareza em cada etapa.
            </p>
          </div>

          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() => setIsModalOpen(true)}
            className="w-full shrink-0 sm:w-auto"
          >
            <i className="fas fa-plus mr-2 text-xs" />
            Novo plano
          </Button>
        </section>

        {/* Filtros */}
        <PlanFilters
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          selectedDepartment={selectedDepartment}
          setSelectedDepartment={setSelectedDepartment}
        />

        {/* Lista de planos */}
        <section>
          <div className="mb-5">
            <h2 className="text-base font-semibold text-brand-900">
              Lista de planos
            </h2>

            <p className="mt-1 text-xs text-muted">
              {filteredPlans.length}{" "}
              {filteredPlans.length === 1
                ? "plano encontrado"
                : "planos encontrados"}
            </p>
          </div>

          <PlanList plans={filteredPlans} />
        </section>
      </div>

      {/* Modal de novo plano */}
      <NewPlanModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}