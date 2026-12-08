import { useState } from "react";

import StatCard from "../../components/dashboard/StatCard";
import Button from "../../components/ui/Button";

import ProductivityActivityTable from "../../components/dashboard/productivity/ProductivityActivityTable";
import AbsenceTable from "../../components/dashboard/productivity/AbsenceTable";
import RegisterAbsenceModal from "../../components/dashboard/productivity/RegisterAbsenceModal";

const initialActivities = [
  {
    id: 1,
    title: "Desenvolvimento do Novo Layout da Plataforma Hossi360",
    responsible: "Nsimba Afonso",
    status: "em curso",
    subtasks: 0,
    precedents: 0,
    deadline: "10/12/2026",
  },
  {
    id: 2,
    title:
      "Suporte Técnico à Engenheira Isabel Borges – Problemas de Atualização de E-mails no Outlook (GWIC)",
    responsible: "Nsimba Afonso",
    status: "concluído",
    subtasks: 0,
    precedents: 0,
    deadline: "03/12/2026",
  },
  {
    id: 3,
    title: "Verificar e testar novas funcionalidades hossi360",
    responsible: "Dionísio Francisco",
    status: "em curso",
    subtasks: 0,
    precedents: 0,
    deadline: "01/12/2026",
  },
  {
    id: 4,
    title:
      "Suporte Técnico Remoto para Sincronização e Resolução de Problemas de E-mail no Outlook – GWIC",
    responsible: "Nsimba Afonso",
    status: "concluído",
    subtasks: 0,
    precedents: 0,
    deadline: "02/12/2026",
  },
  {
    id: 5,
    title: "Desenvolvimento de Melhorias no Layout da Plataforma Hossi360",
    responsible: "Nsimba Afonso",
    status: "em curso",
    subtasks: 0,
    precedents: 0,
    deadline: "31/12/2026",
  },
  {
    id: 6,
    title: "Elaboração da Memória Descritiva do Sistema Mono Saúde",
    responsible: "Nsimba Afonso",
    status: "concluído",
    subtasks: 0,
    precedents: 0,
    deadline: "01/12/2026",
  },
  {
    id: 7,
    title:
      "Análise e Implementação de Melhorias de Usabilidade e Segurança no Hossi360",
    responsible: "Nsimba Afonso",
    status: "concluído",
    subtasks: 0,
    precedents: 0,
    deadline: "30/11/2026",
  },
  {
    id: 8,
    title: "Reestruturação e Melhoria do Website Institucional da Hossidev",
    responsible: "Nsimba Afonso",
    status: "em curso",
    subtasks: 0,
    precedents: 0,
    deadline: "07/12/2026",
  },
  {
    id: 9,
    title:
      "Suporte Técnico na Resolução de Problemas de Licenciamento do Outlook do Engenheiro Lurssen (GWIC)",
    responsible: "Nsimba Afonso",
    status: "concluído",
    subtasks: 0,
    precedents: 0,
    deadline: "25/11/2026",
  },
  {
    id: 10,
    title:
      "Suporte Técnico e Recuperação de Acesso aos E-mails Institucionais da Hossidev",
    responsible: "Nsimba Afonso",
    status: "concluído",
    subtasks: 0,
    precedents: 0,
    deadline: "25/11/2026",
  },
  {
    id: 11,
    title:
      "Melhoria da Experiência de Utilização e Fluxo de Navegação do Mono Saúde",
    responsible: "Nsimba Afonso",
    status: "concluído",
    subtasks: 0,
    precedents: 0,
    deadline: "27/11/2026",
  },
  {
    id: 12,
    title:
      "Análise de Problemas de Acessibilidade nos Perfis de Paciente e Médico do Mono Saúde",
    responsible: "Nsimba Afonso",
    status: "concluído",
    subtasks: 0,
    precedents: 0,
    deadline: "25/11/2026",
  },
  {
    id: 13,
    title:
      "Instalação e Teste de Sistemas Operativos em Computadores e Discos Rígidos",
    responsible: "Nsimba Afonso",
    status: "concluído",
    subtasks: 0,
    precedents: 0,
    deadline: "23/11/2026",
  },
  {
    id: 14,
    title:
      "Melhoria da Navegação e Experiência de Utilização da Plataforma de Línguas",
    responsible: "Nsimba Afonso",
    status: "concluído",
    subtasks: 0,
    precedents: 0,
    deadline: "27/11/2026",
  },
  {
    id: 15,
    title:
      "Análise e Prototipagem de Melhorias nos Formulários do Mono Saúde",
    responsible: "Nsimba Afonso",
    status: "concluído",
    subtasks: 0,
    precedents: 0,
    deadline: "24/11/2026",
  },
  {
    id: 16,
    title:
      "Suporte Técnico para Download e Instalação do Microsoft Project",
    responsible: "Nsimba Afonso",
    status: "concluído",
    subtasks: 0,
    precedents: 0,
    deadline: "25/11/2026",
  },
  {
    id: 17,
    title:
      "Testes e Prototipagem de Melhorias nas Telas de Autenticação do Mono Saúde",
    responsible: "Nsimba Afonso",
    status: "concluído",
    subtasks: 0,
    precedents: 0,
    deadline: "23/11/2026",
  },
  {
    id: 18,
    title:
      "Auxílio na Configuração de E-mail Profissional e Assinatura no Outlook",
    responsible: "Nsimba Afonso",
    status: "concluído",
    subtasks: 0,
    precedents: 0,
    deadline: "27/11/2026",
  },
  {
    id: 19,
    title:
      "Envio de Materiais Audiovisuais para Criação de Conteúdos e Divulgação da Hossidev",
    responsible: "Nsimba Afonso",
    status: "concluído",
    subtasks: 0,
    precedents: 0,
    deadline: "27/11/2026",
  },
];

const statistics = [
  {
    title: "Actividades em atraso",
    value: 2,
    description: "Actividades com prazo ultrapassado",
    icon: "fas fa-clock",
    color: "red",
  },
  {
    title: "Com precedentes pendentes",
    value: 0,
    description: "Actividades com precedentes por concluir",
    icon: "fas fa-link",
    color: "amber",
  },
  {
    title: "Em revisão",
    value: 0,
    description: "Actividades a aguardar revisão",
    icon: "fas fa-clipboard-check",
    color: "blue",
  },
  {
    title: "Ausências aprovadas",
    value: 0,
    description: "Ausências com aprovação",
    icon: "fas fa-calendar-check",
    color: "green",
  },
];

function formatDate(value) {
  if (!value) return "";

  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}

export default function Produtividade() {
  const [activities] = useState(initialActivities);
  const [absences, setAbsences] = useState([]);
  const [isAbsenceModalOpen, setIsAbsenceModalOpen] = useState(false);

  const handleSaveAbsence = (absenceData) => {
    const newAbsence = {
      id: Date.now(),
      user: "Nsimba Afonso",
      startDate: formatDate(absenceData.startDate),
      endDate: formatDate(absenceData.endDate),
      category: absenceData.category,
      status: "Pendente de aprovação",
    };

    setAbsences((current) => [newAbsence, ...current]);
    setIsAbsenceModalOpen(false);
  };

  return (
    <>
      <title>Produtividade | Hossi360</title>

      <div className="space-y-8">
        {/* Cabeçalho */}
        <section>
          <h1 className="text-xl font-bold tracking-tight text-brand-900 sm:text-2xl">
            Produtividade
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Acompanhe a execução das actividades, identifique pendências e
            consulte a disponibilidade da equipa.
          </p>
        </section>

        {/* Indicadores */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statistics.map((statistic) => (
            <StatCard key={statistic.title} {...statistic} />
          ))}
        </section>

        {/* Acompanhamento das actividades */}
        <section className="space-y-4">
          <div>
            <h2 className="text-base font-semibold text-brand-900 sm:text-lg">
              Acompanhamento das actividades
            </h2>

            <p className="mt-1 text-xs leading-5 text-muted">
              Indicadores limitados ao trabalho a que tem acesso. Abra uma
              actividade para configurar a organização e a recorrência.
            </p>
          </div>

          <ProductivityActivityTable activities={activities} />
        </section>

        {/* Ausências e disponibilidade */}
        <section className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-brand-900 sm:text-lg">
                Ausências e disponibilidade
              </h2>

              <p className="mt-1 max-w-2xl text-xs leading-5 text-muted">
                Solicitações exigem aprovação de outro gestor. Uma ausência
                aprovada sinaliza conflitos; os prazos e responsáveis
                mantêm-se até decisão da gestão.
              </p>
            </div>

            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => setIsAbsenceModalOpen(true)}
            >
              <i className="fas fa-plus mr-2 text-xs" />
              Registar ausência
            </Button>
          </div>

          <AbsenceTable absences={absences} />
        </section>
      </div>

      {/* Modal de registo de ausência */}
      <RegisterAbsenceModal
        isOpen={isAbsenceModalOpen}
        onClose={() => setIsAbsenceModalOpen(false)}
        onSave={handleSaveAbsence}
      />
    </>
  );
}
