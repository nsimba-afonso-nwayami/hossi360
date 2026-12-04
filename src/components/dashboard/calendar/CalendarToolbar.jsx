import Button from "../../ui/Button";

const views = [
  { id: "day", label: "Dia" },
  { id: "workweek", label: "Semana de trabalho" },
  { id: "week", label: "Semana" },
  { id: "month", label: "Mês" },
];

function getWeekStart(date) {
  const start = new Date(date);
  const day = start.getDay();
  start.setDate(start.getDate() - (day === 0 ? 6 : day - 1));
  return start;
}

export default function CalendarToolbar({
  currentDate,
  view,
  onViewChange,
  onNavigate,
  onToday,
  onPrint,
  onShare,
  onReminder,
  onNewMeeting,
}) {
  const formatRange = () => {
    if (view === "month") {
      return currentDate.toLocaleDateString("pt-PT", {
        month: "long",
        year: "numeric",
      });
    }

    if (view === "day") {
      return currentDate.toLocaleDateString("pt-PT", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });
    }

    const start = getWeekStart(currentDate);
    const end = new Date(start);

    end.setDate(start.getDate() + (view === "workweek" ? 4 : 6));

    const first = start.toLocaleDateString("pt-PT", {
      day: "2-digit",
      month: "short",
    });

    const last = end.toLocaleDateString("pt-PT", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    return `${first} – ${last}`;
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToday}
            className="cursor-pointer rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            Hoje
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onNavigate(-1)}
              aria-label="Período anterior"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100"
            >
              <i className="fas fa-chevron-left text-xs" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate(1)}
              aria-label="Próximo período"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100"
            >
              <i className="fas fa-chevron-right text-xs" />
            </button>
          </div>

          <h2 className="ml-1 text-base font-semibold capitalize text-brand-900 sm:text-lg">
            {formatRange()}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            <i className="fas fa-print" />
            Imprimir
          </button>

          <button
            type="button"
            onClick={onShare}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            <i className="fas fa-share-alt" />
            Partilhar
          </button>

          <button
            type="button"
            onClick={onReminder}
            aria-label="Preferências de lembrete"
            title="Preferências de lembrete"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition-colors hover:bg-gray-50 hover:text-brand-900"
          >
            <i className="far fa-bell" />
          </button>

          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={onNewMeeting}
          >
            <i className="fas fa-plus mr-2 text-xs" />
            Nova reunião
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1 rounded-lg border border-gray-200 bg-white p-1">
        {views.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onViewChange(item.id)}
            className={`cursor-pointer rounded-md px-3 py-2 text-xs font-medium transition-colors ${
              view === item.id
                ? "bg-brand-900 text-white"
                : "text-gray-600 hover:bg-gray-100 hover:text-brand-900"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
