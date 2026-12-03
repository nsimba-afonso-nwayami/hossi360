import { NavLink } from "react-router-dom";

const menuGroups = [
  {
    title: "Visão geral",
    items: [
      {
        label: "Visão geral",
        icon: "fas fa-gauge-high",
        path: "/dashboard",
        end: true,
      },
    ],
  },
  {
    title: "Planeamento e trabalho",
    items: [
      {
        label: "Projectos",
        icon: "fas fa-diagram-project",
        path: "/dashboard/projectos",
      },
      {
        label: "Planos",
        icon: "fas fa-clipboard-list",
        path: "/dashboard/planos",
      },
      {
        label: "Actividades",
        icon: "fas fa-list-check",
        path: "/dashboard/actividades",
      },
      {
        label: "Ordens de Serviço",
        icon: "fas fa-file-lines",
        path: "/dashboard/ordens-servico",
      },
    ],
  },
  {
    title: "Agenda e colaboração",
    items: [
      {
        label: "Calendário",
        icon: "fas fa-calendar-days",
        path: "/dashboard/calendario",
      },
      {
        label: "Reuniões",
        icon: "fas fa-users",
        path: "/dashboard/reunioes",
      },
      {
        label: "Correio",
        icon: "fas fa-envelope",
        path: "/dashboard/correio",
      },
      {
        label: "Drive",
        icon: "fas fa-cloud",
        path: "/dashboard/drive",
      },
    ],
  },
  {
    title: "Gestão e acompanhamento",
    items: [
      {
        label: "Produtividade",
        icon: "fas fa-chart-line",
        path: "/dashboard/produtividade",
      },
      {
        label: "Relatórios",
        icon: "fas fa-chart-pie",
        path: "/dashboard/relatorios",
      },
      {
        label: "Equipa e departamentos",
        icon: "fas fa-people-group",
        path: "/dashboard/equipa",
      },
    ],
  },
  {
    title: "Pedidos e compras",
    items: [
      {
        label: "Suporte interno",
        icon: "fas fa-headset",
        path: "/dashboard/suporte-interno",
      },
      {
        label: "Compras e aprovisionamento",
        icon: "fas fa-cart-shopping",
        path: "/dashboard/compras",
      },
      {
        label: "Pagamentos mensais",
        icon: "fas fa-credit-card",
        path: "/dashboard/pagamentos",
      },
    ],
  },
  {
    title: "Conta e suporte",
    items: [
      {
        label: "Plano e suporte",
        icon: "fas fa-circle-question",
        path: "/dashboard/plano-suporte",
      },
      {
        label: "Configurações",
        icon: "fas fa-gear",
        path: "/dashboard/configuracoes",
      },
    ],
  },
];

export default function Sidebar({ isOpen, onClose }) {
  const handleLogout = () => {
    // Implementar encerramento da sessão na integração com o backend.
  };

  return (
    <>
      {/* Fundo escurecido e desfocado no mobile */}
      <button
        type="button"
        aria-label="Fechar menu"
        onClick={onClose}
        tabIndex={isOpen ? 0 : -1}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-all duration-500 ease-in-out lg:hidden ${
          isOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      />

      {/* Sidebar */}
      <aside
        aria-hidden={!isOpen ? undefined : undefined}
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-brand-900 text-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Logótipo */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-6">
          <NavLink
            to="/dashboard"
            onClick={onClose}
            className="text-2xl font-bold tracking-tight text-white"
          >
            Hossi360
          </NavLink>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
          >
            <i className="fas fa-times text-lg" />
          </button>
        </div>

        {/* Identificação da área */}
        <div className="shrink-0 px-6 pb-4 pt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
            Gestão de actividades
          </p>
        </div>

        {/* Navegação */}
        <nav className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 pb-5">
          {menuGroups.map((group) => (
            <div key={group.title}>
              <h2 className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-white/50">
                {group.title}
              </h2>

              <div className="space-y-1">
                {group.items.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.end}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-md px-3 py-2.5 text-[13px] font-medium transition-colors ${
                        isActive
                          ? "bg-white text-brand-900 shadow-sm"
                          : "text-white/80 hover:bg-white/10 hover:text-white"
                      }`
                    }
                  >
                    <i className={`${item.icon} w-5 text-center text-sm`} />
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Terminar sessão */}
        <div className="shrink-0 border-t border-white/10 px-5 py-4">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <i className="fas fa-right-from-bracket w-5 text-center" />
            Terminar sessão
          </button>
        </div>
      </aside>
    </>
  );
}
