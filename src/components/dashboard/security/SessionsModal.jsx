import Modal from "../../ui/Modal";
import Button from "../../ui/Button";

export default function SessionsModal({
  isOpen,
  onClose,
  sessions,
  onRevoke,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Sessões activas"
      size="md"
    >
      <div>
        <p className="text-sm leading-6 text-muted">
          Reveja as sessões com acesso à sua conta. Pode terminar
          as sessões que já não utiliza.
        </p>

        <div className="mt-6 space-y-3">
          {sessions.map((session) => (
            <div
              key={session.id}
              className="flex flex-col gap-3 rounded-lg border border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background text-muted">
                  <i className="fas fa-desktop" />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-800">
                    {session.current ? "Este dispositivo" : "Sessão activa"}
                  </p>

                  {session.date && (
                    <p className="mt-1 text-xs text-muted">
                      {session.date}
                    </p>
                  )}

                  {session.current && (
                    <span className="mt-2 inline-flex rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-semibold text-green-700">
                      Sessão actual
                    </span>
                  )}
                </div>
              </div>

              {!session.current && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onRevoke(session.id)}
                >
                  Revogar
                </Button>
              )}
            </div>
          ))}

          {sessions.length === 0 && (
            <div className="rounded-lg border border-dashed border-gray-300 px-4 py-8 text-center">
              <i className="fas fa-desktop text-2xl text-gray-300" />
              <p className="mt-3 text-sm text-muted">
                Não existem outras sessões activas.
              </p>
            </div>
          )}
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
