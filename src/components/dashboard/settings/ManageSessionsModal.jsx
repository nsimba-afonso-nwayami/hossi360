import Modal from "../../ui/Modal";
import Button from "../../ui/Button";

export default function ManageSessionsModal({
  isOpen,
  onClose,
  sessions,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Sessões activas"
      size="md"
    >
      <div>
        <div className="space-y-3">
          {sessions.map((session) => (
            <div
              key={session.id}
              className="flex items-start gap-3 rounded-lg border border-gray-200 p-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background text-muted">
                <i className="fas fa-desktop text-base" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-gray-800">
                    {session.current ? "Este dispositivo" : "Outro dispositivo"}
                  </h3>

                  {session.current && (
                    <span className="rounded-full bg-green-50 px-2 py-1 text-[10px] font-semibold text-green-700">
                      Sessão actual
                    </span>
                  )}
                </div>

                <p className="mt-2 text-xs leading-5 text-muted">
                  Entrada: {session.login}
                </p>

                <p className="text-xs leading-5 text-muted">
                  Última utilização: {session.lastActivity}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={onClose}
          >
            Fechar
          </Button>
        </div>
      </div>
    </Modal>
  );
}
