import { useState } from "react";

import Button from "../../components/ui/Button";
import SecurityCard from "../../components/dashboard/security/SecurityCard";
import ActivateMfaModal from "../../components/dashboard/security/ActivateMfaModal";
import SessionsModal from "../../components/dashboard/security/SessionsModal";

const initialSessions = [
  {
    id: 1,
    date: "23/11/2026, 15:51:41",
    current: false,
  },
  {
    id: 2,
    date: "23/11/2026, 16:03:10",
    current: false,
  },
  {
    id: 3,
    date: "27/11/2026, 08:00:25",
    current: false,
  },
  {
    id: 4,
    date: null,
    current: true,
  },
];

export default function Seguranca() {
  const [isMfaModalOpen, setIsMfaModalOpen] = useState(false);
  const [isSessionsModalOpen, setIsSessionsModalOpen] = useState(false);
  const [sessions, setSessions] = useState(initialSessions);

  const handleRevokeSession = (sessionId) => {
    setSessions((currentSessions) =>
      currentSessions.filter((session) => session.id !== sessionId)
    );
  };

  return (
    <>
      <title>Segurança | Hossi360</title>

      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            Segurança
          </h1>

          <p className="mt-2 text-sm text-muted">
            Proteja a sua conta e acompanhe os acessos à plataforma.
          </p>
        </div>

        {/* Autenticação de dois factores */}
        <div className="space-y-5">
          <SecurityCard
            icon="fas fa-shield-halved"
            title="Autenticação de dois factores"
            description="Confirme a entrada com a palavra-passe e um código da sua aplicação de autenticação. A activação termina as outras sessões."
          >
            <div className="mb-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                MFA por activar
              </span>
            </div>

            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={() => setIsMfaModalOpen(true)}
            >
              <i className="fas fa-shield-halved mr-2 text-xs" />
              Activar MFA
            </Button>
          </SecurityCard>

          {/* Sessões e recuperação */}
          <SecurityCard
            icon="fas fa-laptop"
            title="Sessões e recuperação"
            description="Reveja os dispositivos com sessão activa e revogue os que já não utiliza. Recuperar a palavra-passe não remove o MFA."
          >
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => setIsSessionsModalOpen(true)}
            >
              <i className="fas fa-desktop mr-2 text-xs" />
              Gerir sessões
            </Button>

            <div className="mt-5 rounded-lg bg-background p-4">
              <div className="flex items-start gap-3">
                <i className="fas fa-key mt-0.5 text-sm text-brand-700" />

                <div>
                  <h3 className="text-sm font-medium text-gray-800">
                    Códigos de recuperação
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-muted">
                    Se perder o autenticador, entre com um código de
                    recuperação. Cada código só pode ser utilizado uma vez.
                  </p>
                </div>
              </div>
            </div>
          </SecurityCard>

          {/* Histórico de segurança */}
          <SecurityCard
            icon="fas fa-clock-rotate-left"
            title="Histórico de segurança"
            description="Acompanhe os eventos relacionados com a segurança da sua conta."
          >
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-200 px-4 py-10 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background text-muted">
                <i className="fas fa-shield-alt text-lg" />
              </div>

              <p className="mt-3 text-sm font-medium text-gray-700">
                Sem eventos recentes.
              </p>
            </div>
          </SecurityCard>
        </div>
      </div>

      {/* Modais */}
      <ActivateMfaModal
        isOpen={isMfaModalOpen}
        onClose={() => setIsMfaModalOpen(false)}
      />

      <SessionsModal
        isOpen={isSessionsModalOpen}
        onClose={() => setIsSessionsModalOpen(false)}
        sessions={sessions}
        onRevoke={handleRevokeSession}
      />
    </>
  );
}
