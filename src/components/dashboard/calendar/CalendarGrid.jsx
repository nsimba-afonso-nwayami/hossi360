const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function startOfWeek(date) {
  const result = new Date(date);
  result.setDate(result.getDate() - result.getDay());
  result.setHours(0, 0, 0, 0);
  return result;
}

function getVisibleDays(currentDate, view) {
  if (view === "day") {
    return [new Date(currentDate)];
  }

  if (view === "workweek") {
    const monday = new Date(currentDate);
    const day = monday.getDay();
    monday.setDate(monday.getDate() - (day === 0 ? 6 : day - 1));

    return Array.from({ length: 5 }, (_, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      return date;
    });
  }

  if (view === "week") {
    const sunday = startOfWeek(currentDate);

    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(sunday);
      date.setDate(sunday.getDate() + index);
      return date;
    });
  }

  const first = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  );

  const start = startOfWeek(first);

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date;
  });
}

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function eventColor(type) {
  const colors = {
    activity: "border-green-200 bg-green-50 text-green-800",
    meeting: "border-blue-200 bg-blue-50 text-blue-800",
    payment: "border-amber-200 bg-amber-50 text-amber-800",
    project: "border-purple-200 bg-purple-50 text-purple-800",
    absence: "border-orange-200 bg-orange-50 text-orange-800",
  };

  return colors[type] || "border-gray-200 bg-gray-50 text-gray-700";
}

function EventItem({ event, onClick, compact = false }) {
  return (
    <button
      type="button"
      onClick={() => onClick(event)}
      className={`block w-full overflow-hidden rounded-md border px-2 py-1.5 text-left transition-opacity hover:opacity-75 ${eventColor(event.type)}`}
    >
      {event.time && (
        <span className="block text-[10px] font-semibold">
          {event.time}
          {event.endTime ? ` – ${event.endTime}` : ""}
        </span>
      )}

      <span
        className={`block font-medium leading-4 ${
          compact ? "line-clamp-2 text-[10px]" : "text-[11px]"
        }`}
      >
        {event.title}
      </span>
    </button>
  );
}

function MonthGrid({
  days,
  currentDate,
  events,
  onEventClick,
  onDateClick,
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
        {weekDays.map((day, index) => (
          <div
            key={index}
            className="py-3 text-center text-[10px] font-semibold uppercase text-muted sm:text-xs"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {days.map((day, index) => {
          const key = dateKey(day);
          const dayEvents = events.filter((event) => event.date === key);
          const isCurrentMonth =
            day.getMonth() === currentDate.getMonth();

          return (
            <div
              key={index}
              className="min-h-[105px] border-b border-r border-gray-100 p-1.5 sm:min-h-[135px] sm:p-2"
            >
              <button
                type="button"
                onClick={() => onDateClick(day)}
                className={`mb-1 flex h-7 w-7 items-center justify-center rounded-full text-xs font-medium ${
                  isCurrentMonth
                    ? "text-gray-700 hover:bg-gray-100"
                    : "text-gray-300"
                }`}
              >
                {day.getDate()}
              </button>

              <div className="space-y-1">
                {dayEvents.slice(0, 3).map((event) => (
                  <EventItem
                    key={event.id}
                    event={event}
                    onClick={onEventClick}
                    compact
                  />
                ))}

                {dayEvents.length > 3 && (
                  <p className="px-1 text-[9px] font-medium text-muted">
                    +{dayEvents.length - 3} mais
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function CalendarGrid({
  currentDate,
  view,
  events,
  onEventClick,
  onDateClick,
}) {
  const days = getVisibleDays(currentDate, view);

  if (view === "month") {
    return (
      <MonthGrid
        days={days}
        currentDate={currentDate}
        events={events}
        onEventClick={onEventClick}
        onDateClick={onDateClick}
      />
    );
  }

  const untimedEvents = events.filter((event) => !event.time);
  const timedEvents = events.filter((event) => event.time);

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <div className="min-w-[650px]">
        {/* Cabeçalho dos dias */}
        <div
          className="grid border-b border-gray-200 bg-white"
          style={{
            gridTemplateColumns: `65px repeat(${days.length}, minmax(0, 1fr))`,
          }}
        >
          <div className="border-r border-gray-100" />

          {days.map((day, index) => (
            <button
              key={index}
              type="button"
              onClick={() => onDateClick(day)}
              className="border-r border-gray-100 px-2 py-3 text-center transition-colors hover:bg-gray-50"
            >
              <span className="block text-[10px] font-medium uppercase text-muted">
                {weekDays[day.getDay()]}
              </span>
              <span className="mt-1 block text-lg font-semibold text-brand-900">
                {day.getDate()}
              </span>
            </button>
          ))}
        </div>

        {/* Compromissos sem horário */}
        <div
          className="grid border-b border-gray-200 bg-gray-50/70"
          style={{
            gridTemplateColumns: `65px repeat(${days.length}, minmax(0, 1fr))`,
          }}
        >
          <div className="border-r border-gray-100 px-2 py-3">
            <span className="text-[10px] font-semibold text-muted">
              Sem horário
            </span>
          </div>

          {days.map((day, index) => {
            const key = dateKey(day);
            const dayEvents = untimedEvents.filter(
              (event) => event.date === key
            );

            return (
              <div
                key={index}
                className="min-h-16 space-y-1 border-r border-gray-100 p-1.5"
              >
                {dayEvents.map((event) => (
                  <EventItem
                    key={event.id}
                    event={event}
                    onClick={onEventClick}
                  />
                ))}
              </div>
            );
          })}
        </div>

        {/* Grelha horária */}
        <div>
          {Array.from({ length: 24 }, (_, hour) => (
            <div
              key={hour}
              className="grid min-h-14 border-b border-gray-100 last:border-0"
              style={{
                gridTemplateColumns: `65px repeat(${days.length}, minmax(0, 1fr))`,
              }}
            >
              <div className="border-r border-gray-100 px-2 pt-2 text-right text-[10px] text-muted">
                {String(hour).padStart(2, "0")}:00
              </div>

              {days.map((day, index) => {
                const key = dateKey(day);
                const hourEvents = timedEvents.filter(
                  (event) =>
                    event.date === key &&
                    Number(event.time.split(":")[0]) === hour
                );

                return (
                  <div
                    key={index}
                    className="min-w-0 space-y-1 border-r border-gray-100 p-1"
                  >
                    {hourEvents.map((event) => (
                      <EventItem
                        key={event.id}
                        event={event}
                        onClick={onEventClick}
                      />
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
