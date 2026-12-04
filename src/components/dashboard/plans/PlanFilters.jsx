import Select from "../../ui/Select";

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

export default function PlanFilters({
  selectedStatus,
  setSelectedStatus,
  selectedDepartment,
  setSelectedDepartment,
}) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
      <div className="mb-5">
        <h2 className="text-sm font-semibold text-brand-900">
          Filtrar planos
        </h2>

        <p className="mt-1 text-xs text-muted">
          Organize os planos por estado e departamento.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="Estado"
          name="status"
          options={statusOptions}
          value={selectedStatus}
          onChange={(event) => setSelectedStatus(event.target.value)}
        />

        <Select
          label="Departamento"
          name="department"
          options={departmentOptions}
          value={selectedDepartment}
          onChange={(event) => setSelectedDepartment(event.target.value)}
        />
      </div>
    </section>
  );
}