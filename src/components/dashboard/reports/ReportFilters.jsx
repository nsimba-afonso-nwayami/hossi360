import Select from "../../ui/Select";

const statusOptions = [
  { value: "", label: "Todos os estados" },
  { value: "Por iniciar", label: "Por iniciarem" },
  { value: "Em curso", label: "Em curso" },
  { value: "Bloqueado", label: "Bloqueado" },
  { value: "Em revisão", label: "Em revisão" },
  { value: "Concluído", label: "Concluído" },
  { value: "Cancelado", label: "Cancelado" },
];

const departmentOptions = [
  { value: "", label: "Todos os departamentos" },
  {
    value: "Produção e Desenvolvimento",
    label: "Produção e Desenvolvimento",
  },
  { value: "Comercial e Marketing", label: "Comercial e Marketing" },
  { value: "Administrativo", label: "Administrativo" },
];

const technicianOptions = [
  { value: "", label: "Todos os técnicos" },
  { value: "Nildo", label: "Nildo" },
  { value: "Dionísio Francisco", label: "Dionísio Francisco" },
  { value: "Walter Neves", label: "Walter Neves" },
  { value: "Jeny José", label: "Jeny José" },
  { value: "Cristine Manuel", label: "Cristine Manuel" },
  { value: "Edson Manuel", label: "Edson Manuel" },
  { value: "Dionisio", label: "Dionisio" },
  { value: "Nsimba Afonso", label: "Nsimba Afonso" },
  { value: "Claudina Costa", label: "Claudina Costa" },
  { value: "Helder Neves", label: "Helder Neves" },
];

export default function ReportFilters({
  filters,
  onChange,
}) {
  return (
    <div className="grid gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:grid-cols-2 xl:grid-cols-3">
      <Select
        label="Estado"
        name="status"
        options={statusOptions}
        value={filters.status}
        onChange={(value) => onChange("status", value)}
      />

      <Select
        label="Departamento"
        name="department"
        options={departmentOptions}
        value={filters.department}
        onChange={(value) => onChange("department", value)}
      />

      <Select
        label="Técnico"
        name="technician"
        options={technicianOptions}
        value={filters.technician}
        onChange={(value) => onChange("technician", value)}
      />
    </div>
  );
}
