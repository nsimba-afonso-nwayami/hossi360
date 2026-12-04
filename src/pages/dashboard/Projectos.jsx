import { useMemo, useState } from "react";

import Button from "../../components/ui/Button";
import StatCard from "../../components/dashboard/StatCard";

import ProjectFilters from "../../components/dashboard/projects/ProjectFilters";
import ProjectList from "../../components/dashboard/projects/ProjectList";
import NewProjectModal from "../../components/dashboard/projects/NewProjectModal";

const initialProjects = [
  {
    id: 1,
    name: "RADAR - PARTE LOGICA",
    responsible: "",
    department: "Produção e Desenvolvimento",
    status: "Planeados",
    progress: 0,
    startDate: "",
    deadline: "",
    milestonesDelivered: 0,
  },
];

export default function Projectos() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("todos");
  const [selectedResponsible, setSelectedResponsible] = useState("todos");
  const [selectedProgress, setSelectedProgress] = useState("todos");

  const projects = initialProjects;

  // Filtragem dos projectos
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch = project.name
        .toLowerCase()
        .includes(search.trim().toLowerCase());

      const matchesStatus =
        selectedStatus === "todos" || project.status === selectedStatus;

      const matchesResponsible =
        selectedResponsible === "todos" ||
        project.responsible === selectedResponsible;

      let matchesProgress = true;

      if (selectedProgress === "inicio") {
        matchesProgress = project.progress === 0;
      }

      if (selectedProgress === "evolucao") {
        matchesProgress = project.progress > 0 && project.progress < 100;
      }

      if (selectedProgress === "concluido") {
        matchesProgress = project.progress === 100;
      }

      return (
        matchesSearch &&
        matchesStatus &&
        matchesResponsible &&
        matchesProgress
      );
    });
  }, [
    projects,
    search,
    selectedStatus,
    selectedResponsible,
    selectedProgress,
  ]);

  // Indicadores
  const totalProjects = filteredProjects.length;

  const inProgress = filteredProjects.filter(
    (project) => project.status === "Em curso"
  ).length;

  const delayedProjects = filteredProjects.filter(
    (project) => project.status === "Em atraso"
  ).length;

  const deliveredMilestones = filteredProjects.reduce(
    (total, project) => total + project.milestonesDelivered,
    0
  );

  // Limpar filtros
  const handleClearFilters = () => {
    setSearch("");
    setSelectedStatus("todos");
    setSelectedResponsible("todos");
    setSelectedProgress("todos");
  };

  return (
    <>
      <title>Projectos | Hossi360</title>

      <div className="space-y-8">
        {/* Cabeçalho */}
        <section className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-brand-900 sm:text-2xl">
              Projectos
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Uma visão clara da evolução, das entregas e dos prazos da equipa.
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
            Novo projecto
          </Button>
        </section>

        {/* Indicadores */}
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Projectos na selecção"
            value={totalProjects}
            description="Projectos encontrados"
            icon="fas fa-folder-open"
            color="blue"
          />

          <StatCard
            title="Em curso"
            value={inProgress}
            description="Projectos em execução"
            icon="fas fa-spinner"
            color="amber"
          />

          <StatCard
            title="Projectos em atraso"
            value={delayedProjects}
            description="Projectos que precisam de atenção"
            icon="fas fa-clock"
            color="red"
          />

          <StatCard
            title="Marcos entregues"
            value={deliveredMilestones}
            description="Marcos concluídos"
            icon="fas fa-flag-checkered"
            color="green"
          />
        </section>

        {/* Filtros */}
        <ProjectFilters
          search={search}
          setSearch={setSearch}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          selectedResponsible={selectedResponsible}
          setSelectedResponsible={setSelectedResponsible}
          selectedProgress={selectedProgress}
          setSelectedProgress={setSelectedProgress}
          onClear={handleClearFilters}
        />

        {/* Lista de projectos */}
        <section>
          <div className="mb-5">
            <h2 className="text-base font-semibold text-brand-900">
              Lista de projectos
            </h2>

            <p className="mt-1 text-xs text-muted">
              {totalProjects}{" "}
              {totalProjects === 1
                ? "projecto encontrado"
                : "projectos encontrados"}
            </p>
          </div>

          <ProjectList projects={filteredProjects} />
        </section>
      </div>

      {/* Modal de novo projecto */}
      <NewProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}