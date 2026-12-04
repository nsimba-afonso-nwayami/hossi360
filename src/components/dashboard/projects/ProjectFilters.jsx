import Input from "../../ui/Input";
import Select from "../../ui/Select";
import Button from "../../ui/Button";

const statusOptions = [
  { value: "todos", label: "Todos os estados" },
  { value: "Planeados", label: "Planeados" },
  { value: "Em curso", label: "Em curso" },
  { value: "Suspensos", label: "Suspensos" },
  { value: "Concluídos", label: "Concluídos" },
  { value: "Cancelados", label: "Cancelados" },
  { value: "Arquivados", label: "Arquivados" },
];

const responsibleOptions = [
  { value: "todos", label: "Todos os responsáveis" },
  { value: "Dionísio Francisco", label: "Dionísio Francisco" },
  { value: "Jeny José", label: "Jeny José" },
  { value: "Edson Manuel", label: "Edson Manuel" },
  { value: "Nsimba Afonso", label: "Nsimba Afonso" },
];

const progressOptions = [
  { value: "todos", label: "Todo o progresso" },
  { value: "inicio", label: "Por iniciar (0%)" },
  { value: "evolucao", label: "Em evolução (1–99%)" },
  { value: "concluido", label: "Concluídos (100%)" },
];

export default function ProjectFilters({
  search,
  setSearch,
  selectedStatus,
  setSelectedStatus,
  selectedResponsible,
  setSelectedResponsible,
  selectedProgress,
  setSelectedProgress,
  onClear,
}) {
  const hasActiveFilters =
    search.trim() !== "" ||
    selectedStatus !== "todos" ||
    selectedResponsible !== "todos" ||
    selectedProgress !== "todos";

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-brand-900">
            Filtrar projectos
          </h2>

          <p className="mt-1 text-xs text-muted">
            Pesquise e organize os projectos pelos critérios disponíveis.
          </p>
        </div>

        {hasActiveFilters && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClear}
          >
            <i className="fas fa-rotate-left mr-2 text-xs" />
            Limpar filtros
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="sm:col-span-2 xl:col-span-1">
          <Input
            label="Pesquisar"
            name="search"
            placeholder="Pesquisar projecto..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <Select
          label="Estado"
          name="status"
          options={statusOptions}
          value={selectedStatus}
          onChange={setSelectedStatus}
        />

        <Select
          label="Responsável"
          name="responsible"
          options={responsibleOptions}
          value={selectedResponsible}
          onChange={setSelectedResponsible}
        />

        <Select
          label="Progresso"
          name="progress"
          options={progressOptions}
          value={selectedProgress}
          onChange={setSelectedProgress}
        />
      </div>
    </section>
  );
}