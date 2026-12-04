import { useState } from "react";

import Button from "../../components/ui/Button";
import StatCard from "../../components/dashboard/StatCard";

import ActivityCard from "../../components/dashboard/home/ActivityCard";
import TeamProgressCard from "../../components/dashboard/home/TeamProgressCard";
import PlanCard from "../../components/dashboard/home/PlanCard";
import DepartmentCard from "../../components/dashboard/home/DepartmentCard";
import NewActivityModal from "../../components/dashboard/home/NewActivityModal";

const statistics = [
  {
    id: 1,
    title: "Total de actividades",
    value: "17",
    description: "Actividades no âmbito seleccionado",
    icon: "fas fa-list-check",
    color: "blue",
  },
  {
    id: 2,
    title: "Concluídas",
    value: "14",
    description: "82% do total de actividades",
    icon: "fas fa-circle-check",
    color: "green",
  },
  {
    id: 3,
    title: "Em curso",
    value: "3",
    description: "Trabalho em execução",
    icon: "fas fa-spinner",
    color: "amber",
  },
  {
    id: 4,
    title: "Em atraso",
    value: "1",
    description: "Prazos que precisam de atenção",
    icon: "fas fa-clock",
    color: "red",
  },
];

const activities = [
  {
    id: 1,
    title: "Verificar e testar novas funcionalidades Hossi360",
    responsible: "Dionísio Francisco",
    date: "01/12/2026",
    status: "Em curso",
  },
  {
    id: 2,
    title:
      "Suporte Técnico Remoto para Sincronização e Resolução de Problemas de E-mail no Outlook – GWIC",
    responsible: "Nsimba Afonso",
    date: "02/12/2026",
    status: "Concluído",
  },
  {
    id: 3,
    title: "Desenvolvimento de Melhorias no Layout da Plataforma Hossi360",
    responsible: "Nsimba Afonso",
    date: "31/12/2026",
    status: "Em curso",
  },
  {
    id: 4,
    title: "Elaboração da Memória Descritiva do Sistema Mono Saúde",
    responsible: "Nsimba Afonso",
    date: "01/12/2026",
    status: "Concluído",
  },
];

const plans = [
  {
    id: 1,
    title: "Reunião semanal com a equipa",
    frequency: "Mensal",
    activities: 0,
  },
  {
    id: 2,
    title:
      "Finalização das Verificações Técnicas das Plataformas WeCiwa e Hossi360",
    frequency: "Mensal",
    activities: 1,
  },
  {
    id: 3,
    title:
      "Finalizar as verificações técnicas e operacionais do aplicativo WeCiwa",
    frequency: "Mensal",
    activities: 0,
  },
];

const departments = [
  {
    id: 1,
    name: "Produção e Desenvolvimento",
    activities: 17,
    icon: "fas fa-code",
  },
  {
    id: 2,
    name: "Comercial e Marketing",
    activities: 0,
    icon: "fas fa-bullhorn",
  },
  {
    id: 3,
    name: "Administrativo",
    activities: 0,
    icon: "fas fa-building",
  },
];

function SectionHeader({ title, action, href }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <h2 className="text-base font-semibold text-brand-900 sm:text-lg">
        {title}
      </h2>

      {action && (
        <a
          href={href}
          className="shrink-0 text-xs font-semibold text-brand-700 transition-colors hover:text-brand-900 sm:text-sm"
        >
          {action}
          <i className="fas fa-arrow-right ml-2 text-[10px]" />
        </a>
      )}
    </div>
  );
}

export default function Home() {
  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false);

  const handleOpenActivityModal = () => {
    setIsActivityModalOpen(true);
  };

  const handleCloseActivityModal = () => {
    setIsActivityModalOpen(false);
  };

  return (
    <>
      <title>Dashboard | Hossi360</title>

      <div className="space-y-8">
        {/* Apresentação */}
        <section>
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-brand-900 sm:text-2xl">
                Visão geral
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                Acompanhe o estado das suas actividades, consulte os principais
                indicadores e mantenha o trabalho organizado.
              </p>
            </div>

            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={handleOpenActivityModal}
              className="w-full shrink-0 sm:w-auto"
            >
              <i className="fas fa-plus mr-2 text-xs" />
              Nova actividade
            </Button>
          </div>

          {/* Indicadores */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {statistics.map((statistic) => (
              <StatCard
                key={statistic.id}
                title={statistic.title}
                value={statistic.value}
                description={statistic.description}
                icon={statistic.icon}
                color={statistic.color}
              />
            ))}
          </div>
        </section>

        {/* Actividades e progresso da equipa */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6 xl:col-span-2">
            <SectionHeader
              title="Actividades em destaque"
              action="Ver todas"
              href="/dashboard/actividades"
            />

            <div>
              {activities.map((activity) => (
                <ActivityCard key={activity.id} {...activity} />
              ))}
            </div>
          </div>

          <TeamProgressCard
            percentage={82}
            completed={14}
            remaining={3}
            total={17}
          />
        </section>

        {/* Planos e departamentos */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
            <SectionHeader
              title="Os seus planos"
              action="Explorar planos"
              href="/dashboard/planos"
            />

            <div>
              {plans.map((plan) => (
                <PlanCard key={plan.id} {...plan} />
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
            <SectionHeader title="Por departamento" />

            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-900/5 text-brand-700">
                <i className="fas fa-sitemap text-lg" />
              </div>

              <div>
                <p className="text-2xl font-bold text-brand-900">3</p>

                <p className="text-xs text-muted">Departamentos</p>
              </div>
            </div>

            <div className="space-y-3">
              {departments.map((department) => (
                <DepartmentCard
                  key={department.id}
                  {...department}
                />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Modal de nova actividade */}
      <NewActivityModal
        isOpen={isActivityModalOpen}
        onClose={handleCloseActivityModal}
      />
    </>
  );
}
