import { useState } from "react";

import Button from "../../components/ui/Button";
import SettingsSection from "../../components/dashboard/settings/SettingsSection";
import ManageSessionsModal from "../../components/dashboard/settings/ManageSessionsModal";
import ChangePasswordModal from "../../components/dashboard/settings/ChangePasswordModal";
import MeetingSettingsModal from "../../components/dashboard/settings/MeetingSettingsModal";

const sessions = [
  {
    id: 1,
    login: "23/11/2026, 15:51:41",
    lastActivity: "23/11/2026, 15:51:41",
    current: false,
  },
  {
    id: 2,
    login: "23/11/2026, 15:51:58",
    lastActivity: "23/11/2026, 16:03:10",
    current: false,
  },
  {
    id: 3,
    login: "27/11/2026, 07:56:01",
    lastActivity: "27/11/2026, 08:00:25",
    current: false,
  },
  {
    id: 4,
    login: "09/12/2026, 10:40:34",
    lastActivity: "09/12/2026, 11:09:12",
    current: true,
  },
];

export default function Configuracoes() {
  const [activeModal, setActiveModal] = useState(null);

  const openModal = (modal) => {
    setActiveModal(modal);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  return (
    <>
      <title>Configurações | Hossi360</title>

      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            Configurações
          </h1>

          <p className="mt-2 text-sm text-muted">
            Gerencie as preferências do espaço de trabalho, da aplicação e dos seus dados.
          </p>
        </div>

        <div className="space-y-5">
          {/* Espaço de trabalho */}
          <SettingsSection
            icon="fas fa-building"
            title="Espaço de trabalho"
            description="O acesso é protegido por e-mail e palavra-passe próprios da plataforma. A autorização por empresa, função, departamento e participação é verificada no servidor."
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-background p-4">
                <p className="text-xs font-medium text-muted">Empresa</p>
                <p className="mt-1 text-sm font-semibold text-gray-800">—</p>
              </div>

              <div className="rounded-lg bg-background p-4">
                <p className="text-xs font-medium text-muted">A sua função</p>
                <p className="mt-1 text-sm font-semibold text-gray-800">—</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={() => openModal("meeting")}
              >
                <i className="fas fa-video mr-2 text-xs" />
                Definições da reunião
              </Button>

              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={() => openModal("sessions")}
              >
                <i className="fas fa-desktop mr-2 text-xs" />
                Gerir sessões
              </Button>

              <Button
                type="button"
                variant="outline"
                size="md"
                onClick={() => openModal("password")}
              >
                <i className="fas fa-key mr-2 text-xs" />
                Alterar palavra-passe
              </Button>

              <Button
                type="button"
                variant="outline"
                size="md"
                disabled
              >
                <i className="fas fa-file-arrow-rotate-left mr-2 text-xs" />
                Recuperar rascunho
              </Button>

              <Button
                type="button"
                variant="outline"
                size="md"
                disabled
              >
                <i className="fas fa-plus mr-2 text-xs" />
                Criar outra empresa
              </Button>
            </div>
          </SettingsSection>

          {/* Aplicação e dados locais */}
          <SettingsSection
            icon="fas fa-mobile-screen"
            title="Aplicação e dados locais"
            description="Consulte dados sincronizados e actualize checklists ou contribuições mesmo sem ligação."
          >
            <div className="rounded-lg border border-gray-200 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Estado da fila local
                  </p>

                  <p className="mt-1 text-xs text-muted">
                    0 alterações na fila local.
                  </p>
                </div>

                <span className="inline-flex w-fit items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                  Sem alterações pendentes
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <Button
                type="button"
                variant="primary"
                size="md"
                disabled
              >
                <i className="fas fa-rotate mr-2 text-xs" />
                Sincronizar
              </Button>

              <Button
                type="button"
                variant="outline"
                size="md"
                disabled
              >
                <i className="fas fa-trash-can mr-2 text-xs" />
                Limpar cache local
              </Button>

              <Button
                type="button"
                variant="outline"
                size="md"
                disabled
              >
                <i className="fas fa-download mr-2 text-xs" />
                Instalar aplicação
              </Button>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-lg bg-background p-4">
              <i className="fas fa-lock mt-0.5 text-sm text-brand-700" />

              <p className="text-xs leading-5 text-muted">
                Dados e alterações locais cifrados neste dispositivo. O acesso
                offline exige a palavra-passe e a opção Lembrar-me. A limpeza
                é bloqueada enquanto houver alterações pendentes.
              </p>
            </div>
          </SettingsSection>

          {/* Cópia dos dados acessíveis */}
          <SettingsSection
            icon="fas fa-database"
            title="Cópia dos dados acessíveis"
            description="Exporte uma cópia JSON dos dados actualmente acessíveis. Esta cópia não substitui uma política de backup e recuperação do servidor."
          >
            <Button
              type="button"
              variant="outline"
              size="md"
              disabled
            >
              <i className="fas fa-file-export mr-2 text-xs" />
              Exportar cópia JSON
            </Button>
          </SettingsSection>

          {/* Recuperação de dados */}
          <SettingsSection
            icon="fas fa-clock-rotate-left"
            title="Recuperação de dados"
            description="Consulte e restaure os registos eliminados a que tem acesso."
          >
            <div className="rounded-lg border border-gray-200 p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background text-muted">
                  <i className="fas fa-trash-can" />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-gray-800">
                    Registos eliminados
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-muted">
                    Consulte os registos eliminados que continuam disponíveis
                    para recuperação.
                  </p>

                  <Button
                    type="button"
                    variant="outline"
                    size="md"
                    className="mt-4"
                    disabled
                  >
                    Consultar registos eliminados
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4">
              <div className="flex items-start gap-3">
                <i className="fas fa-check-circle mt-0.5 text-sm text-green-700" />

                <p className="text-xs leading-5 text-green-800">
                  A sessão online foi recuperada. O cofre offline permanece
                  protegido pela palavra-passe.
                </p>
              </div>
            </div>

            <div className="mt-4">
              <Button
                type="button"
                variant="primary"
                size="md"
                disabled
              >
                <i className="fas fa-lock-open mr-2 text-xs" />
                Desbloquear dados locais
              </Button>
            </div>
          </SettingsSection>
        </div>
      </div>

      {/* Modais */}
      <ManageSessionsModal
        isOpen={activeModal === "sessions"}
        onClose={closeModal}
        sessions={sessions}
      />

      <ChangePasswordModal
        isOpen={activeModal === "password"}
        onClose={closeModal}
      />

      <MeetingSettingsModal
        isOpen={activeModal === "meeting"}
        onClose={closeModal}
      />
    </>
  );
}
