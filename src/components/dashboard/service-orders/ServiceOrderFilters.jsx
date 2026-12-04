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

export default function ServiceOrderFilters({
  search,
  setSearch,
  selectedStatus,
  setSelectedStatus,
  onClear,
}) {
  const hasActiveFilters =
    search.trim() !== "" || selectedStatus !== "todos";

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-brand-900">
            Filtrar ordens
          </h2>
          <p className="mt-1 text-xs text-muted">
            Pesquise pelo número, título ou cliente da ordem de serviço.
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Pesquisar"
          name="search"
          placeholder="Número, título ou cliente..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <Select
          label="Estado"
          name="status"
          options={statusOptions}
          value={selectedStatus}
          onChange={setSelectedStatus}
        />
      </div>
    </section>
  );
}