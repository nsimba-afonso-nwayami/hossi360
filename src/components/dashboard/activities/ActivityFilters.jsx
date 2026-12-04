import Input from "../../ui/Input";
import Select from "../../ui/Select";
import Button from "../../ui/Button";

const statusOptions = [
  { value: "todos", label: "Todos os estados" },
  { value: "Por iniciar", label: "Por iniciar" },
  { value: "Em curso", label: "Em curso" },
  { value: "Bloqueado", label: "Bloqueado" },
  { value: "Em revisão", label: "Em revisão" },
  { value: "Concluído", label: "Concluído" },
  { value: "Cancelado", label: "Cancelado" },
];

const departmentOptions = [
  { value: "todos", label: "Todos os departamentos" },
  {
    value: "Produção e Desenvolvimento",
    label: "Produção e Desenvolvimento",
  },
  { value: "Comercial e Marketing", label: "Comercial e Marketing" },
  { value: "Administrativo", label: "Administrativo" },
];

export default function ActivityFilters({
  search,
  setSearch,
  selectedStatus,
  setSelectedStatus,
  selectedDepartment,
  setSelectedDepartment,
  onClear,
}) {
  const hasActiveFilters =
    search.trim() !== "" ||
    selectedStatus !== "todos" ||
    selectedDepartment !== "todos";

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-brand-900">
            Filtrar actividades
          </h2>

          <p className="mt-1 text-xs text-muted">
            Encontre actividades por nome, estado ou departamento.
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="sm:col-span-2 xl:col-span-1">
          <Input
            label="Pesquisar"
            name="search"
            placeholder="Pesquisar actividade..."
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
          label="Departamento"
          name="department"
          options={departmentOptions}
          value={selectedDepartment}
          onChange={setSelectedDepartment}
        />
      </div>
    </section>
  );
}