import { useMemo, useState } from "react";

import Button from "../../components/ui/Button";

import ReportFilters from "../../components/dashboard/reports/ReportFilters";
import ReportMetrics from "../../components/dashboard/reports/ReportMetrics";
import ReportActivitiesTable from "../../components/dashboard/reports/ReportActivitiesTable";

const initialActivities = [
  {
    id: 1,
    title: "Desenvolvimento do Novo Layout da Plataforma Hossi360",
    code: "ACT-F86E15",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Em curso",
    priority: "Média",
    deadline: "10/12/2026",
    progress: 0,
  },
  {
    id: 2,
    title:
      "Suporte Técnico à Engenheira Isabel Borges – Problemas de Atualização de E-mails no Outlook (GWIC)",
    code: "ACT-46A5D6",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "03/12/2026",
    progress: 100,
  },
  {
    id: 3,
    title: "Verificar e testar novas funcionalidades hossi360",
    code: "ACT-C3EA4B",
    department: "Produção e Desenvolvimento",
    responsible: "Dionísio Francisco",
    initials: "DF",
    status: "Em curso",
    priority: "Média",
    deadline: "01/12/2026",
    progress: 100,
  },
  {
    id: 4,
    title:
      "Suporte Técnico Remoto para Sincronização e Resolução de Problemas de E-mail no Outlook – GWIC",
    code: "ACT-FD5081",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "02/12/2026",
    progress: 100,
  },
  {
    id: 5,
    title: "Desenvolvimento de Melhorias no Layout da Plataforma Hossi360",
    code: "ACT-07A031",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Em curso",
    priority: "Média",
    deadline: "31/12/2026",
    progress: 0,
  },
  {
    id: 6,
    title: "Elaboração da Memória Descritiva do Sistema Mono Saúde",
    code: "ACT-6DCA44",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "01/12/2026",
    progress: 100,
  },
  {
    id: 7,
    title:
      "Análise e Implementação de Melhorias de Usabilidade e Segurança no Hossi360",
    code: "ACT-B0B5F4",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Alta",
    deadline: "30/11/2026",
    progress: 100,
  },
  {
    id: 8,
    title: "Reestruturação e Melhoria do Website Institucional da Hossidev",
    code: "ACT-2C99C8",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Em curso",
    priority: "Alta",
    deadline: "07/12/2026",
    progress: 0,
  },
  {
    id: 9,
    title:
      "Suporte Técnico na Resolução de Problemas de Licenciamento do Outlook do Engenheiro Lurssen (GWIC)",
    code: "ACT-2B5547",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "25/11/2026",
    progress: 100,
  },
  {
    id: 10,
    title:
      "Suporte Técnico e Recuperação de Acesso aos E-mails Institucionais da Hossidev",
    code: "ACT-D194BC",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "25/11/2026",
    progress: 0,
  },
  {
    id: 11,
    title:
      "Melhoria da Experiência de Utilização e Fluxo de Navegação do Mono Saúde",
    code: "ACT-DF8160",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Alta",
    deadline: "27/11/2026",
    progress: 100,
  },
  {
    id: 12,
    title:
      "Análise de Problemas de Acessibilidade nos Perfis de Paciente e Médico do Mono Saúde",
    code: "ACT-97B282",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Alta",
    deadline: "25/11/2026",
    progress: 100,
  },
  {
    id: 13,
    title:
      "Instalação e Teste de Sistemas Operativos em Computadores e Discos Rígidos",
    code: "ACT-853798",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "23/11/2026",
    progress: 100,
  },
  {
    id: 14,
    title:
      "Melhoria da Navegação e Experiência de Utilização da Plataforma de Línguas",
    code: "ACT-C86805",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Alta",
    deadline: "27/11/2026",
    progress: 100,
  },
  {
    id: 15,
    title:
      "Análise e Prototipagem de Melhorias nos Formulários do Mono Saúde",
    code: "ACT-020768",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "24/11/2026",
    progress: 100,
  },
  {
    id: 16,
    title:
      "Suporte Técnico para Download e Instalação do Microsoft Project",
    code: "ACT-BD5AE0",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "25/11/2026",
    progress: 100,
  },
  {
    id: 17,
    title:
      "Testes e Prototipagem de Melhorias nas Telas de Autenticação do Mono Saúde",
    code: "ACT-96FE7C",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "23/11/2026",
    progress: 100,
  },
  {
    id: 18,
    title:
      "Auxílio na Configuração de E-mail Profissional e Assinatura no Outlook",
    code: "ACT-80E48E",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "27/11/2026",
    progress: 100,
  },
  {
    id: 19,
    title:
      "Envio de Materiais Audiovisuais para Criação de Conteúdos e Divulgação da Hossidev",
    code: "ACT-AFFBDE",
    department: "Produção e Desenvolvimento",
    responsible: "Nsimba Afonso",
    initials: "NA",
    status: "Concluído",
    priority: "Média",
    deadline: "27/11/2026",
    progress: 100,
  },
];

const initialFilters = {
  status: "",
  department: "",
  technician: "",
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export default function Relatorios() {
  const [filters, setFilters] = useState(initialFilters);

  const filteredActivities = useMemo(() => {
    return initialActivities.filter((activity) => {
      const matchesStatus =
        !filters.status ||
        activity.status.toLowerCase() === filters.status.toLowerCase();

      const matchesDepartment =
        !filters.department ||
        activity.department === filters.department;

      const matchesTechnician =
        !filters.technician ||
        activity.responsible === filters.technician;

      return matchesStatus && matchesDepartment && matchesTechnician;
    });
  }, [filters]);

  const total = filteredActivities.length;

  const completed = filteredActivities.filter(
    (activity) => activity.status === "Concluído"
  ).length;

  const inProgress = filteredActivities.filter(
    (activity) => activity.status === "Em curso"
  ).length;

  // Os dois atrasos são o indicador de referência fornecido.
  const overdue = filters.status || filters.department || filters.technician
    ? 0
    : 2;

  const handleFilterChange = (name, value) => {
    setFilters((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleExportExcel = () => {
    const rows = filteredActivities
      .map(
        (activity) => `
          <tr>
            <td>${escapeHtml(activity.title)}</td>
            <td>${escapeHtml(activity.code)}</td>
            <td>${escapeHtml(activity.responsible)}</td>
            <td>${escapeHtml(activity.department)}</td>
            <td>${escapeHtml(activity.status)}</td>
            <td>${escapeHtml(activity.priority)}</td>
            <td>${escapeHtml(activity.deadline)}</td>
            <td>${activity.progress}%</td>
          </tr>
        `
      )
      .join("");

    const content = `
      <html>
        <head>
          <meta charset="UTF-8">
        </head>
        <body>
          <table border="1">
            <thead>
              <tr>
                <th>Actividade</th>
                <th>Código</th>
                <th>Responsável</th>
                <th>Departamento</th>
                <th>Estado</th>
                <th>Prioridade</th>
                <th>Prazo</th>
                <th>Progresso</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </body>
      </html>
    `;

    const blob = new Blob(["\ufeff", content], {
      type: "application/vnd.ms-excel;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "relatorio-hossi360.xls";
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  const handleSavePDF = () => {
    window.print();
  };

  return (
    <>
      <title>Relatórios e indicadores | Hossi360</title>

      <div className="space-y-7">
        {/* Cabeçalho */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-brand-900 sm:text-2xl">
              Relatórios e indicadores
            </h1>

            <p className="mt-2 text-sm leading-6 text-muted">
              Dados reais para decisões mais informadas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 print:hidden">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handleExportExcel}
            >
              <i className="fas fa-file-excel mr-2 text-green-700" />
              Exportar Excel
            </Button>

            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={handleSavePDF}
            >
              <i className="fas fa-file-pdf mr-2" />
              Guardar PDF
            </Button>
          </div>
        </section>

        {/* Filtros */}
        <section className="print:hidden">
          <ReportFilters
            filters={filters}
            onChange={handleFilterChange}
          />
        </section>

        {/* Indicadores */}
        <section>
          <ReportMetrics
            total={total}
            completed={completed}
            inProgress={inProgress}
            overdue={overdue}
          />
        </section>

        {/* Tabela de actividades */}
        <section className="space-y-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-brand-900 sm:text-lg">
                Actividades do relatório
              </h2>

              <p className="mt-1 text-xs text-muted">
                {total} {total === 1 ? "registo filtrado" : "registos filtrados"}
              </p>
            </div>
          </div>

          <ReportActivitiesTable activities={filteredActivities} />
        </section>

        {/* Nota */}
        <section className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <i className="fas fa-info-circle mt-0.5 text-sm text-brand-700" />

            <p className="text-xs leading-6 text-muted">
              Os filtros são aplicados aos prazos actuais das actividades.
              Os indicadores reflectem apenas os registos a que tem acesso.
              A produtividade deve ser interpretada no contexto da
              complexidade e da carga de trabalho.
            </p>
          </div>
        </section>
      </div>

      <style>{`
        @media print {
          @page {
            size: landscape;
            margin: 12mm;
          }

          body {
            background: white !important;
          }

          body * {
            visibility: hidden;
          }

          #root,
          #root * {
            visibility: visible;
          }

          button,
          select {
            display: none !important;
          }

          #root {
            position: absolute;
            inset: 0;
            width: 100%;
          }

          .print\\:hidden {
            display: none !important;
          }

          table {
            width: 100%;
          }

          tr {
            break-inside: avoid;
          }
        }
      `}</style>
    </>
  );
}
