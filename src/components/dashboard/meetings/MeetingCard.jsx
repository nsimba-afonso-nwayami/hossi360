export default function MeetingCard({ meeting, onOpen }) {
  const date = new Date(`${meeting.date}T12:00:00`);

  const formattedDate = date.toLocaleDateString("pt-PT", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 transition-colors hover:border-brand-500/40 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm font-semibold leading-6 text-gray-900 sm:text-base">
              {meeting.title}
            </h2>

            {meeting.isRecurring && (
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-medium text-blue-700">
                <i className="fas fa-redo-alt text-[9px]" />
                Recorrente
              </span>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
            <span className="inline-flex items-center gap-2">
              <i className="far fa-calendar" />
              {formattedDate}
            </span>

            <span className="inline-flex items-center gap-2">
              <i className="far fa-clock" />
              {meeting.time || "Sem horário"}
            </span>

            <span className="inline-flex items-center gap-2">
              <i className="fas fa-users" />
              {meeting.participantCount} participantes
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpen(meeting)}
          className="inline-flex w-fit shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-xs font-semibold text-brand-900 transition-colors hover:border-brand-900 hover:bg-brand-900 hover:text-white"
        >
          Abrir reunião
          <i className="fas fa-arrow-right text-[10px]" />
        </button>
      </div>
    </article>
  );
}
