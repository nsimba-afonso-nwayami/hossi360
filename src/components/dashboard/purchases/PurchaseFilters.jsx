import Input from "../../ui/Input";
import Select from "../../ui/Select";

export default function PurchaseFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
}) {
  const statusOptions = [
    { value: "Rascunho", label: "Rascunho" },
    { value: "Validação do departamento", label: "Validação do departamento" },
    { value: "Validação financeira", label: "Validação financeira" },
    { value: "Validação da direcção", label: "Validação da direcção" },
    { value: "Aprovação final", label: "Aprovação final" },
    { value: "Aprovada", label: "Aprovada" },
    { value: "Devolvida para correcção", label: "Devolvida para correcção" },
    { value: "Rejeitada", label: "Rejeitada" },
    { value: "Cancelada", label: "Cancelada" },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <Input
        name="search"
        placeholder="Pesquisar NSAD ou solicitante..."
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
    </div>
  );
}