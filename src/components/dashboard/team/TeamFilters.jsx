import Input from "../../ui/Input";
import Select from "../../ui/Select";

export default function TeamFilters({
  search,
  onSearchChange,
  department,
  onDepartmentChange,
  role,
  onRoleChange,
  access,
  onAccessChange,
}) {
  const departmentOptions = [
    { value: "Sem departamento", label: "Sem departamento" },
    {
      value: "Produção e Desenvolvimento",
      label: "Produção e Desenvolvimento",
    },
    { value: "Comercial e Marketing", label: "Comercial e Marketing" },
    { value: "Administrativo", label: "Administrativo" },
  ];

  const roleOptions = [
    { value: "Administrador", label: "Administrador" },
    { value: "Supervisor", label: "Supervisor" },
    { value: "Colaborador", label: "Colaborador" },
  ];

  const accessOptions = [
    { value: "Activo", label: "Activo" },
    { value: "Suspenso", label: "Suspenso" },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <Input
        name="search"
        placeholder="Pesquisar nome ou e-mail..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <Select
        name="department"
        placeholder="Todos os departamentos"
        options={departmentOptions}
        value={department}
        onChange={(event) => onDepartmentChange(event.target.value)}
      />

      <Select
        name="role"
        placeholder="Todas as funções"
        options={roleOptions}
        value={role}
        onChange={(event) => onRoleChange(event.target.value)}
      />

      <Select
        name="access"
        placeholder="Todos os acessos"
        options={accessOptions}
        value={access}
        onChange={(event) => onAccessChange(event.target.value)}
      />
    </div>
  );
}