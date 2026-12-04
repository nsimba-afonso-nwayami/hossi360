import Modal from "../../ui/Modal";
import Button from "../../ui/Button";

export default function CalendarEventModal({
  isOpen,
  onClose,
  event,
}) {
  if (!event) return null;

  const isActivity = event.type === "activity";

  const formatDate = (date) =>
    new Date(`${date}T12:00:00`).toLocaleDateString("pt-PT", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isActivity ? "Detalhes da actividade" : "Detalhes da reunião"}
      size="md"
    >
      <div className="space-y-5">
        <div>
          <span
            className={`inline-flex rounded-full px-3 py-1 text-[10px] font-semibold ${
              isActivity
                ? "bg-green-50 text-green-700"
                : "bg-blue-50 text-blue-700"
            }`}
          >
            {isActivity ? "Actividade" : "Reunião"}
          </span>

          <h3 className="mt-3 text-lg font-semibold leading-7 text-brand-900">
            {event.title}
          </h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {event.code && (
            <div>
              <p className="text-[11px] text-muted">Código</p>
              <p className="mt-1 text-sm font-medium text-gray-800">
                {event.code}
              </p>
            </div>
          )}

          <div>
            <p className="text-[11px] text-muted">Data</p>
            <p className="mt-1 text-sm font-medium capitalize text-gray-800">
              {formatDate(event.date)}
            </p>
          </div>

          {event.time && (
            <div>
              <p className="text-[11px] text-muted">Horário</p>
              <p className="mt-1 text-sm font-medium text-gray-800">
                {event.time}
                {event.endTime ? ` – ${event.endTime}` : ""}
              </p>
            </div>
          )}

          <div>
            <p className="text-[11px] text-muted">Responsável</p>
            <p className="mt-1 text-sm font-medium text-gray-800">
              {event.responsible || "Não definido"}
            </p>
          </div>

          {event.department && (
            <div>
              <p className="text-[11px] text-muted">Departamento</p>
              <p className="mt-1 text-sm font-medium text-gray-800">
                {event.department}
              </p>
            </div>
          )}

          {event.status && (
            <div>
              <p className="text-[11px] text-muted">Estado</p>
              <p className="mt-1 text-sm font-medium text-gray-800">
                {event.status}
              </p>
            </div>
          )}

          {event.priority && (
            <div>
              <p className="text-[11px] text-muted">Prioridade</p>
              <p className="mt-1 text-sm font-medium text-gray-800">
                {event.priority}
              </p>
            </div>
          )}

          {event.progress !== undefined && (
            <div>
              <p className="text-[11px] text-muted">Progresso</p>
              <p className="mt-1 text-sm font-medium text-gray-800">
                {event.progress}%
              </p>
            </div>
          )}

          {event.location && (
            <div>
              <p className="text-[11px] text-muted">Local</p>
              <p className="mt-1 text-sm font-medium text-gray-800">
                {event.location}
              </p>
            </div>
          )}

          {event.link && (
            <div className="sm:col-span-2">
              <p className="text-[11px] text-muted">Link da reunião</p>
              <a
                href={event.link}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-block break-all text-sm font-medium text-brand-700 hover:underline"
              >
                Abrir reunião
              </a>
            </div>
          )}
        </div>

        {event.description && (
          <div className="border-t border-gray-100 pt-4">
            <p className="text-[11px] text-muted">Descrição</p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-700">
              {event.description}
            </p>
          </div>
        )}

        <div className="flex justify-end border-t border-gray-100 pt-5">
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
