import { useMemo, useState } from "react";

import TeamFilters from "../../components/dashboard/team/TeamFilters";
import TeamList from "../../components/dashboard/team/TeamList";
import DepartmentList from "../../components/dashboard/team/DepartmentList";

const initialPeople = [
  {
    id: 1,
    initials: "N",
    name: "Nildo",
    email: "Restrito",
    department: "Comercial e Marketing",
    role: "Supervisor",
    access: "Activo",
  },
  {
    id: 2,
    initials: "DF",
    name: "Dionísio Francisco",
    email: "Restrito",
    department: "Produção e Desenvolvimento",
    role: "Colaborador",
    access: "Activo",
  },
  {
    id: 3,
    initials: "WN",
    name: "Walter Neves",
    email: "Restrito",
    department: "Administrativo",
    role: "Supervisor",
    access: "Activo",
  },
  {
    id: 4,
    initials: "JJ",
    name: "Jeny José",
    email: "Restrito",
    department: "Produção e Desenvolvimento",
    role: "Supervisor",
    access: "Activo",
  },
  {
    id: 5,
    initials: "CM",
    name: "Cristine Manuel",
    email: "Restrito",
    department: "Comercial e Marketing",
    role: "Colaborador",
    access: "Activo",
  },
  {
    id: 6,
    initials: "EM",
    name: "Edson Manuel",
    email: "Restrito",
    department: "Produção e Desenvolvimento",
    role: "Colaborador",
    access: "Activo",
  },
  {
    id: 7,
    initials: "D",
    name: "Dionisio",
    email: "Restrito",
    department: "Sem departamento",
    role: "Administrador",
    access: "Activo",
  },
  {
    id: 8,
    initials: "NA",
    name: "Nsimba Afonso",
    email: "direcao@hossidev.com",
    department: "Produção e Desenvolvimento",
    role: "Colaborador",
    access: "Activo",
  },
  {
    id: 9,
    initials: "CC",
    name: "Claudina Costa",
    email: "Restrito",
    department: "Administrativo",
    role: "Supervisor",
    access: "Activo",
  },
  {
    id: 10,
    initials: "HN",
    name: "Helder Neves",
    email: "Restrito",
    department: "Sem departamento",
    role: "Administrador",
    access: "Activo",
  },
];

const initialDepartments = [
  {
    name: "Produção e Desenvolvimento",
    people: 4,
  },
  {
    name: "Comercial e Marketing",
    people: 2,
  },
  {
    name: "Administrativo",
    people: 2,
  },
];

export default function Equipa() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [role, setRole] = useState("");
  const [access, setAccess] = useState("");

  const filteredPeople = useMemo(() => {
    return initialPeople.filter((person) => {
      const matchesSearch =
        person.name.toLowerCase().includes(search.toLowerCase()) ||
        person.email.toLowerCase().includes(search.toLowerCase());

      const matchesDepartment =
        !department || person.department === department;

      const matchesRole = !role || person.role === role;

      const matchesAccess = !access || person.access === access;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesRole &&
        matchesAccess
      );
    });
  }, [search, department, role, access]);

  return (
    <>
      <title>Equipa e departamentos | Hossi360</title>

      <div className="space-y-8">
        {/* Cabeçalho */}
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-700">
            Gestão e acompanhamento
          </span>

          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl">
            Equipa e departamentos
          </h1>

          <p className="mt-2 text-sm text-muted">
            Consulte as pessoas, funções, acessos e organização dos
            departamentos.
          </p>
        </div>

        {/* Filtros */}
        <TeamFilters
          search={search}
          onSearchChange={setSearch}
          department={department}
          onDepartmentChange={setDepartment}
          role={role}
          onRoleChange={setRole}
          access={access}
          onAccessChange={setAccess}
        />

        {/* Pessoas */}
        <TeamList people={filteredPeople} />

        {/* Departamentos */}
        <DepartmentList departments={initialDepartments} />
      </div>
    </>
  );
}