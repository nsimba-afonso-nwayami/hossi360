import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Modal from "../ui/Modal";

export default function Header({ onMenuClick }) {
  const navigate = useNavigate();

  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Nova actividade atribuída",
      message: "Foi-lhe atribuída uma nova actividade.",
      content:
        "Foi-lhe atribuída uma nova actividade no sistema Hossi360. Consulte a área de actividades para visualizar os detalhes, verificar os prazos e acompanhar as tarefas associadas.",
      time: "Há 5 minutos",
      date: "03 de Dezembro de 2026",
      unread: true,
      icon: "fas fa-list-check",
    },
    {
      id: 2,
      title: "Reunião agendada",
      message: "Tem uma reunião agendada para hoje.",
      content:
        "Foi agendada uma nova reunião para hoje. Consulte o calendário para verificar o horário, os participantes e os restantes detalhes da reunião.",
      time: "Há 30 minutos",
      date: "03 de Dezembro de 2026",
      unread: true,
      icon: "fas fa-calendar-days",
    },
    {
      id: 3,
      title: "Relatório disponível",
      message: "O relatório mensal já está disponível.",
      content:
        "O relatório mensal de actividades encontra-se disponível. Pode consultar os resultados, acompanhar os indicadores de produtividade e analisar o desempenho da equipa.",
      time: "Ontem",
      date: "02 de Dezembro de 2026",
      unread: false,
      icon: "fas fa-file-lines",
    },
  ]);

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  const handleLogout = () => {
    // Simulação de encerramento de sessão.
    navigate("/entrar");
  };

  const handleOpenNotification = (notification) => {
    setNotifications((previousNotifications) =>
      previousNotifications.map((item) =>
        item.id === notification.id
          ? { ...item, unread: false }
          : item
      )
    );

    setShowNotifications(false);
    setSelectedNotification(notification);
  };

  const handleCloseNotification = () => {
    setSelectedNotification(null);
  };

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-8 lg:left-72">
        {/* Navegação e título */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Abrir menu de navegação"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-brand-900 transition-colors hover:bg-background lg:hidden"
          >
            <i className="fas fa-bars text-xl" />
          </button>

          {/* Regressar */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Regressar à página anterior"
            title="Voltar"
            className="flex h-10 w-10 cursor-pointer shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-background hover:text-brand-900"
          >
            <i className="fas fa-arrow-left" />
          </button>

          {/* Título */}
          <h1 className="truncate text-sm font-semibold text-brand-900 sm:text-lg">
            Gestão de actividades
          </h1>
        </div>

        {/* Ações do cabeçalho */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          {/* Notificações */}
          <button
            type="button"
            onClick={() => setShowNotifications(true)}
            aria-label="Ver notificações"
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-background hover:text-brand-900"
          >
            <i className="fas fa-bell text-lg" />

            {unreadCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-semibold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          <div className="hidden h-9 w-px bg-gray-200 sm:block" />

          {/* Dados do utilizador */}
          <div className="hidden items-center gap-3 sm:flex">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-900 text-sm font-semibold text-white">
              JO
            </div>

            <div className="hidden min-w-0 md:block">
              <p className="max-w-36 truncate text-sm font-semibold text-gray-800">
                João Oliveira
              </p>
              <p className="text-xs text-muted">Colaborador</p>
            </div>
          </div>

          {/* Terminar sessão */}
          <button
            type="button"
            onClick={handleLogout}
            title="Terminar sessão"
            aria-label="Terminar sessão"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <i className="fas fa-right-from-bracket text-lg" />
          </button>
        </div>
      </header>

      {/* Modal: Lista de notificações */}
      <Modal
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        title="Notificações"
        size="md"
      >
        <div>
          {/* Resumo */}
          <div className="mb-5">
            <h3 className="text-base font-semibold text-brand-900">
              Todas as notificações
            </h3>

            <p className="mt-1 text-sm text-muted">
              {unreadCount > 0
                ? `Tem ${unreadCount} notificações por ler.`
                : "Não tem notificações por ler."}
            </p>
          </div>

          {/* Lista */}
          <div className="space-y-3">
            {notifications.map((notification) => (
              <button
                key={notification.id}
                type="button"
                onClick={() => handleOpenNotification(notification)}
                className={`flex w-full cursor-pointer gap-3 rounded-lg border border-gray-200 p-4 text-left transition-colors hover:border-brand-500 hover:bg-background ${
                  notification.unread ? "bg-green-50/40" : "bg-white"
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-900/10 text-brand-900">
                  <i className={`${notification.icon} text-base`} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold text-gray-800">
                      {notification.title}
                    </h4>

                    {notification.unread && (
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                    )}
                  </div>

                  <p className="mt-1 text-xs leading-5 text-muted">
                    {notification.message}
                  </p>

                  <span className="mt-2 block text-[11px] text-gray-400">
                    {notification.time}
                  </span>
                </div>

                <div className="flex shrink-0 items-center">
                  <i className="fas fa-chevron-right text-xs text-gray-400" />
                </div>
              </button>
            ))}

            {notifications.length === 0 && (
              <div className="py-10 text-center">
                <i className="fas fa-bell-slash text-3xl text-gray-300" />

                <p className="mt-3 text-sm font-medium text-gray-700">
                  Sem notificações
                </p>

                <p className="mt-1 text-xs text-muted">
                  Quando receber notificações, elas aparecerão aqui.
                </p>
              </div>
            )}
          </div>
        </div>
      </Modal>

      {/* Modal: Leitura da notificação */}
      <Modal
        isOpen={Boolean(selectedNotification)}
        onClose={handleCloseNotification}
        title="Detalhes da notificação"
        size="md"
      >
        {selectedNotification && (
          <div>
            {/* Voltar à lista */}
            <button
              type="button"
              onClick={() => {
                setSelectedNotification(null);
                setShowNotifications(true);
              }}
              className="mb-6 flex cursor-pointer items-center gap-2 text-sm font-medium text-brand-700 transition-colors hover:text-brand-900"
            >
              <i className="fas fa-arrow-left text-xs" />
              Voltar às notificações
            </button>

            {/* Cabeçalho da notificação */}
            <div className="flex items-start gap-4 border-b border-gray-100 pb-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-900/10 text-brand-900">
                <i className={`${selectedNotification.icon} text-xl`} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-base font-semibold text-brand-900">
                  {selectedNotification.title}
                </h3>

                <p className="mt-1 text-xs text-muted">
                  {selectedNotification.date} · {selectedNotification.time}
                </p>
              </div>
            </div>

            {/* Conteúdo */}
            <div className="py-6">
              <h4 className="mb-3 text-sm font-semibold text-gray-800">
                Mensagem
              </h4>

              <p className="text-sm leading-7 text-gray-600">
                {selectedNotification.content}
              </p>
            </div>

            {/* Estado */}
            <div className="flex items-center gap-2 border-t border-gray-100 pt-4">
              <i className="fas fa-check-circle text-sm text-brand-500" />

              <span className="text-xs text-muted">
                Esta notificação foi marcada como lida.
              </span>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
