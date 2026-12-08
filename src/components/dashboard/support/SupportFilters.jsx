import Input from "../../ui/Input";
import Select from "../../ui/Select";

export default function SupportFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
  category,
  onCategoryChange,
  onlyMyRequests,
  onOnlyMyRequestsChange,
}) {
  const statusOptions = [
    { value: "aberto", label: "Aberto" },
    { value: "em curso", label: "Em curso" },
    { value: "resolvido", label: "Resolvido" },
    { value: "fechado", label: "Fechado" },
    { value: "cancelado", label: "Cancelado" },
  ];

  const categoryOptions = [
    { value: "TI", label: "TI" },
    { value: "Manutenção", label: "Manutenção" },
    { value: "Administração", label: "Administração" },
    { value: "Materiais", label: "Materiais" },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <Input
          name="search"
          placeholder="Pesquisar pedidos..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />

        <Select
          name="status"
          placeholder="Todos os estados"
          options={statusOptions}
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
        />

        <Select
          name="category"
          placeholder="Todas as categorias"
          options={categoryOptions}
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        />
      </div>

      <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm text-gray-700">
        <input
          type="checkbox"
          checked={onlyMyRequests}
          onChange={(event) => onOnlyMyRequestsChange(event.target.checked)}
          className="h-4 w-4 cursor-pointer rounded border-gray-300 accent-brand-900"
        />
        Os meus pedidos
      </label>
    </div>
  );
}