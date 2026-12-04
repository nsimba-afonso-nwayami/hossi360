import Modal from "../../ui/Modal";
import Button from "../../ui/Button";

function formatDate(value) {
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}

function getEventType(type) {
  return type === "meeting" ? "Reuniões" : "Actividades";
}

function getSchedule(event) {
  if (!event.time) return "Sem horário";

  const endDate = event.endDate || event.date;
  const end = event.endTime
    ? `${formatDate(endDate)} ${event.endTime}`
    : "";

  return end ? `${event.time} — ${end}` : event.time;
}

export default function PrintCalendarModal({
  isOpen,
  onClose,
  events = [],
  periodLabel,
  generatedDate,
}) {
  const sortedEvents = [...events].sort((a, b) => {
    const dateComparison = a.date.localeCompare(b.date);
    if (dateComparison !== 0) return dateComparison;
    return (a.time || "").localeCompare(b.time || "");
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Pré-visualização para impressão"
      size="lg"
    >
      <div className="space-y-5">
        <div
          id="calendar-print-preview"
          className="space-y-5 bg-white text-gray-900"
        >
          <style>{`
            @media print {
              body * {
                visibility: hidden !important;
              }
              #calendar-print-preview,
              #calendar-print-preview * {
                visibility: visible !important;
              }
              #calendar-print-preview {
                position: absolute !important;
                inset: 0 !important;
                width: 100% !important;
                padding: 24px !important;
                background: white !important;
              }
              @page {
                size: landscape;
                margin: 12mm;
              }
            }
          `}</style>

          <header className="border-b border-gray-200 pb-4">
            <h2 className="text-xl font-bold text-brand-900">
              Hossidev · Calendário Hossi360
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              {periodLabel} · Hora de Angola (UTC+1)
            </p>
            <p className="mt-3 text-xs text-gray-500">
              {events.length} compromisso(s) · filtros actuais aplicados
            </p>
          </header>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-gray-300 bg-gray-50">
                  <th className="px-3 py-3 font-semibold">Data</th>
                  <th className="px-3 py-3 font-semibold">Horário / fim</th>
                  <th className="px-3 py-3 font-semibold">Tipo</th>
                  <th className="px-3 py-3 font-semibold">Compromisso</th>
                </tr>
              </thead>

              <tbody>
                {sortedEvents.map((event) => (
                  <tr key={event.id} className="border-b border-gray-200">
                    <td className="whitespace-nowrap px-3 py-3">
                      {formatDate(event.date)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3">
                      {getSchedule(event)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3">
                      {getEventType(event.type)}
                    </td>
                    <td className="px-3 py-3 font-medium">
                      {event.title}
                    </td>
                  </tr>
                ))}

                {sortedEvents.length === 0 && (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-3 py-8 text-center text-gray-500"
                    >
                      Não existem compromissos para apresentar neste período.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <footer className="border-t border-gray-200 pt-4 text-xs text-gray-500">
            Documento interno · gerado em {generatedDate}.
          </footer>
        </div>

        <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-4 print:hidden">
          <Button type="button" variant="outline" size="md" onClick={onClose}>
            Fechar
          </Button>
          <Button type="button" variant="primary" size="md" onClick={handlePrint}>
            <i className="fas fa-print mr-2 text-xs" />
            Imprimir / guardar PDF
          </Button>
        </div>
      </div>
    </Modal>
  );
}
