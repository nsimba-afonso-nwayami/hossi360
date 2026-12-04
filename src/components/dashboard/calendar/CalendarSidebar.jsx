const calendars = [
  { id: "meetings", label: "Reuniões", color: "bg-blue-500" },
  { id: "activities", label: "Actividades", color: "bg-green-600" },
  { id: "payments", label: "Pagamentos", color: "bg-amber-500" },
  { id: "projects", label: "Projectos", color: "bg-purple-500" },
  { id: "absences", label: "Ausências", color: "bg-orange-500" },
];

const legends = [
  { label: "Faltas registadas", color: "bg-red-500" },
  { label: "Feriados / dias sem trabalho", color: "bg-gray-400" },
];

function getMonthDays(date) {
  const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
  const start = new Date(firstDay);
  start.setDate(start.getDate() - firstDay.getDay());

  return Array.from({ length: 42 }, (_, index) => {
    const day = new Date(start);
    day.setDate(start.getDate() + index);
    return day;
  });
}

function sameDay(a, b) {
  return (
    a.getDate() === b.getDate() &&
    a.getMonth() === b.getMonth() &&
    a.getFullYear() === b.getFullYear()
  );
}

export default function CalendarSidebar({
  currentDate,
  onDateChange,
  visibleCalendars,
  onToggleCalendar,
}) {
  const days = getMonthDays(currentDate);

  const changeMonth = (amount) => {
    const next = new Date(currentDate);
    next.setDate(1);
    next.setMonth(next.getMonth() + amount);
    onDateChange(next);
  };

  return (
    <aside className="space-y-7">
      {/* Mini calendário */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold capitalize text-brand-900">
            {currentDate.toLocaleDateString("pt-PT", {
              month: "long",
              year: "numeric",
            })}
          </h3>

          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              aria-label="Mês anterior"
              className="flex h-7 w-7 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100"
            >
              <i className="fas fa-chevron-left text-[10px]" />
            </button>

            <button
              type="button"
              onClick={() => changeMonth(1)}
              aria-label="Próximo mês"
              className="flex h-7 w-7 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100"
            >
              <i className="fas fa-chevron-right text-[10px]" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-y-1 text-center">
          {["D", "S", "T", "Q", "Q", "S", "S"].map((day, index) => (
            <span
              key={`${day}-${index}`}
              className="py-2 text-[10px] font-semibold text-muted"
            >
              {day}
            </span>
          ))}

          {days.map((day, index) => {
            const isCurrentMonth = day.getMonth() === currentDate.getMonth();
            const isSelected = sameDay(day, currentDate);

            return (
              <button
                key={index}
                type="button"
                onClick={() => onDateChange(day)}
                className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs transition-colors ${
                  isSelected
                    ? "bg-brand-900 font-semibold text-white"
                    : isCurrentMonth
                      ? "text-gray-700 hover:bg-gray-100"
                      : "text-gray-300 hover:bg-gray-50"
                }`}
              >
                {day.getDate()}
              </button>
            );
          })}
        </div>
      </section>

      {/* Os meus calendários */}
      <section>
        <h3 className="mb-4 text-sm font-semibold text-brand-900">
          Os meus calendários
        </h3>

        <div className="space-y-4">
          {calendars.map((calendar) => (
            <label
              key={calendar.id}
              className="flex cursor-pointer items-center gap-3"
            >
              <input
                type="checkbox"
                checked={visibleCalendars[calendar.id]}
                onChange={() => onToggleCalendar(calendar.id)}
                className="h-4 w-4 rounded border-gray-300 accent-[#154400]"
              />

              <span className={`h-2.5 w-2.5 rounded-full ${calendar.color}`} />

              <span className="text-xs text-gray-700">
                {calendar.label}
              </span>
            </label>
          ))}
        </div>
      </section>

      {/* Legenda */}
      <section>
        <h3 className="mb-4 text-sm font-semibold text-brand-900">
          Outros registos
        </h3>

        <div className="space-y-4">
          {legends.map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
              <span className="text-xs text-gray-700">{item.label}</span>
            </div>
          ))}

          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-orange-300" />
            <span className="text-xs text-gray-700">Ausência aprovada</span>
          </div>
        </div>
      </section>

      <div className="rounded-lg bg-background p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-brand-900">
          <i className="fas fa-clock" />
          Hora de Angola · UTC+1
        </div>

        <p className="mt-2 text-[11px] leading-5 text-muted">
          Os compromissos sem hora aparecem na faixa «Sem horário».
        </p>
      </div>

      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
        <p className="text-[11px] leading-5 text-amber-900">
          Pagamentos: vencimentos em aberto e saldo por confirmar. Pagos e
          cancelados ficam disponíveis no mapa de pagamentos.
        </p>
      </div>
    </aside>
  );
}
