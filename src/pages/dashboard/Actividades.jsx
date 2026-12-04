import { useMemo, useState } from "react";

import Button from "../../components/ui/Button";

import ActivityFilters from "../../components/dashboard/activities/ActivityFilters";
import ActivityList from "../../components/dashboard/activities/ActivityList";
import NewActivityModal from "../../components/dashboard/activities/NewActivityModal";

const initialActivities = [
  {
    id: 1,
    title: "Verificar e testar novas funcionalidades hossi360",
    code: "ACT-C3EA4B",
    responsible: "Dionísio Francisco",
    initials: "DF",
    status: "Em curso",
    priority: "Média",
    deadline: "01/12/2026",
    progress: 100,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 2,
    title:
      "Suporte Técnico Remoto para Sincronização e Resolução de Problemas de E-mail no Outlook – GWIC",
    code: "ACT-FD5081",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "02/12/2026",
    progress: 100,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 3,
    title: "Desenvolvimento de Melhorias no Layout da Plataforma Hossi360",
    code: "ACT-07A031",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Em curso",
    priority: "Média",
    deadline: "31/12/2026",
    progress: 0,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 4,
    title: "Elaboração da Memória Descritiva do Sistema Mono Saúde",
    code: "ACT-6DCA44",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "01/12/2026",
    progress: 100,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 5,
    title:
      "Análise e Implementação de Melhorias de Usabilidade e Segurança no Hossi360",
    code: "ACT-B0B5F4",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Alta",
    deadline: "30/11/2026",
    progress: 100,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 6,
    title: "Reestruturação e Melhoria do Website Institucional da Hossidev",
    code: "ACT-2C99C8",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Em curso",
    priority: "Alta",
    deadline: "07/12/2026",
    progress: 0,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 7,
    title:
      "Suporte Técnico na Resolução de Problemas de Licenciamento do Outlook do Engenheiro Lurssen (GWIC)",
    code: "ACT-2B5547",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "25/11/2026",
    progress: 100,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 8,
    title:
      "Suporte Técnico e Recuperação de Acesso aos E-mails Institucionais da Hossidev",
    code: "ACT-D194BC",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "25/11/2026",
    progress: 0,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 9,
    title:
      "Melhoria da Experiência de Utilização e Fluxo de Navegação do Mono Saúde",
    code: "ACT-DF8160",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Alta",
    deadline: "27/11/2026",
    progress: 100,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 10,
    title:
      "Análise de Problemas de Acessibilidade nos Perfis de Paciente e Médico do Mono Saúde",
    code: "ACT-97B282",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Alta",
    deadline: "25/11/2026",
    progress: 100,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 11,
    title:
      "Instalação e Teste de Sistemas Operativos em Computadores e Discos Rígidos",
    code: "ACT-853798",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "23/11/2026",
    progress: 100,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 12,
    title:
      "Melhoria da Navegação e Experiência de Utilização da Plataforma de Línguas",
    code: "ACT-C86805",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Alta",
    deadline: "27/11/2026",
    progress: 100,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 13,
    title:
      "Análise e Prototipagem de Melhorias nos Formulários do Mono Saúde",
    code: "ACT-020768",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "24/11/2026",
    progress: 100,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 14,
    title: "Suporte Técnico para Download e Instalação do Microsoft Project",
    code: "ACT-BD5AE0",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "25/11/2026",
    progress: 100,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 15,
    title:
      "Testes e Prototipagem de Melhorias nas Telas de Autenticação do Mono Saúde",
    code: "ACT-96FE7C",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "23/11/2026",
    progress: 100,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 16,
    title:
      "Auxílio na Configuração de E-mail Profissional e Assinatura no Outlook",
    code: "ACT-80E48E",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "27/11/2026",
    progress: 100,
    department: "Produção e Desenvolvimento",
  },
  {
    id: 17,
    title:
      "Envio de Materiais Audiovisuais para Criação de Conteúdos e Divulgação da Hossidev",
    code: "ACT-AFFBDE",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "",
    progress: null,
    department: "Produção e Desenvolvimento",
  },
];

export default function Actividades() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("todos");
  const [selectedDepartment, setSelectedDepartment] = useState("todos");

  const activities = initialActivities;

  // Filtragem das actividades
  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        activity.title.toLowerCase().includes(searchValue) ||
        activity.code.toLowerCase().includes(searchValue) ||
        activity.responsible.toLowerCase().includes(searchValue);

      const matchesStatus =
        selectedStatus === "todos" || activity.status === selectedStatus;

      const matchesDepartment =
        selectedDepartment === "todos" ||
        activity.department === selectedDepartment;

      return matchesSearch && matchesStatus && matchesDepartment;
    });
  }, [activities, search, selectedStatus, selectedDepartment]);

  // Limpar filtros
  const handleClearFilters = () => {
    setSearch("");
    setSelectedStatus("todos");
    setSelectedDepartment("todos");
  };

  return (
    <>
      <title>Actividades | Hossi360</title>

      <div className="space-y-8">
        {/* Cabeçalho */}
        <section className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-brand-900 sm:text-2xl">
              Actividades
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Prioridades alinhadas. Trabalho acompanhado. Resultados visíveis.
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
            Nova actividade
          </Button>
        </section>

        {/* Filtros */}
        <ActivityFilters
          search={search}
          setSearch={setSearch}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          selectedDepartment={selectedDepartment}
          setSelectedDepartment={setSelectedDepartment}
          onClear={handleClearFilters}
        />

        {/* Lista de actividades */}
        <section>
          <div className="mb-5">
            <h2 className="text-base font-semibold text-brand-900">
              Lista de actividades
            </h2>

            <p className="mt-1 text-xs text-muted">
              {filteredActivities.length}{" "}
              {filteredActivities.length === 1
                ? "actividade encontrada"
                : "actividades encontradas"}
            </p>
          </div>

          <ActivityList activities={filteredActivities} />
        </section>
      </div>

      {/* Modal de nova actividade */}
      <NewActivityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}