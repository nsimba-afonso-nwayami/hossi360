import { useMemo, useState } from "react";

import CalendarToolbar from "../../components/dashboard/calendar/CalendarToolbar";
import CalendarSidebar from "../../components/dashboard/calendar/CalendarSidebar";
import CalendarGrid from "../../components/dashboard/calendar/CalendarGrid";
import CalendarEventModal from "../../components/dashboard/calendar/CalendarEventModal";
import NewMeetingModal from "../../components/dashboard/calendar/NewMeetingModal";
import ShareCalendarModal from "../../components/dashboard/calendar/ShareCalendarModal";
import PrintCalendarModal from "../../components/dashboard/calendar/PrintCalendarModal";
import ReminderPreferencesModal from "../../components/dashboard/calendar/ReminderPreferencesModal";

const initialEvents = [
  {
    id: 1,
    type: "activity",
    title: "Análise e Implementação de Melhorias de Usabilidade e Segurança no Hossi360",
    code: "ACT-B0B5F4",
    date: "2026-11-30",
    responsible: "Nsimba Afonso",
    status: "Concluído",
    priority: "Alta",
    progress: 100,
  },
  {
    id: 2,
    type: "activity",
    title: "Verificar e testar novas funcionalidades hossi360",
    code: "ACT-C3EA4B",
    date: "2026-12-01",
    responsible: "Dionísio Francisco",
    status: "Em curso",
    priority: "Média",
    progress: 100,
  },
  {
    id: 3,
    type: "activity",
    title: "Elaboração da Memória Descritiva do Sistema Mono Saúde",
    code: "ACT-6DCA44",
    date: "2026-12-01",
    responsible: "Nsimba Afonso",
    status: "Concluído",
    priority: "Média",
    progress: 100,
  },
  {
    id: 4,
    type: "activity",
    title: "Suporte Técnico Remoto para Sincronização e Resolução de Problemas de E-mail no Outlook – GWIC",
    code: "ACT-2B5547",
    date: "2026-12-02",
    responsible: "Nsimba Afonso",
    status: "Concluído",
    priority: "Média",
    progress: 100,
  },
  {
    id: 5,
    type: "meeting",
    title: "Gestão Estratégica, Desenvolvimento e Implementação de Software",
    date: "2026-12-02",
    time: "12:00",
    endTime: "13:30",
    responsible: "Nsimba Afonso",
    isRecurring: true,
    description: "Reunião de gestão estratégica e acompanhamento.",
  },
];

const calendarVisibilityDefaults = {
  meetings: true,
  activities: true,
  payments: true,
  projects: true,
  absences: true,
};

const initialReminderSettings = {
  advance: "15",
  platformNotification: true,
  emailReminder: false,
};

function dateToKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function parseLocalDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12);
}

function formatDate(value) {
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}

function getWeekStart(date) {
  const start = new Date(date);
  const day = start.getDay();

  start.setDate(start.getDate() - (day === 0 ? 6 : day - 1));

  return start;
}

function getPeriodRange(currentDate, view) {
  const start = new Date(currentDate);
  const end = new Date(currentDate);

  if (view === "month") {
    start.setDate(1);
    end.setMonth(end.getMonth() + 1, 0);
  } else if (view === "workweek" || view === "week") {
    const weekStart = getWeekStart(currentDate);

    start.setTime(weekStart.getTime());
    end.setTime(weekStart.getTime());
    end.setDate(end.getDate() + (view === "workweek" ? 4 : 6));
  }

  return {
    start: dateToKey(start),
    end: dateToKey(end),
  };
}

function addMonthsKeepingDay(date, amount, originalDay) {
  const target = new Date(
    date.getFullYear(),
    date.getMonth() + amount,
    1,
    12
  );

  const lastDay = new Date(
    target.getFullYear(),
    target.getMonth() + 1,
    0
  ).getDate();

  target.setDate(Math.min(originalDay, lastDay));

  return target;
}

function generateMeetingSeries(meeting) {
  const firstDate = parseLocalDate(meeting.startDate);
  const lastAllowedDate = new Date(firstDate);

  lastAllowedDate.setFullYear(lastAllowedDate.getFullYear() + 1);

  const originalDay = firstDate.getDate();

  const durationDays = Math.max(
    0,
    Math.round(
      (parseLocalDate(meeting.endDate) - firstDate) / 86400000
    )
  );

  const maxOccurrences =
    meeting.repeat === "none"
      ? 1
      : Math.min(
          meeting.endType === "occurrences"
            ? meeting.occurrences
            : 100,
          100
        );

  const untilDate =
    meeting.endType === "date" && meeting.untilDate
      ? parseLocalDate(meeting.untilDate)
      : null;

  const occurrences = [];

  for (let index = 0; index < maxOccurrences; index += 1) {
    let occurrenceDate;

    if (index === 0) {
      occurrenceDate = new Date(firstDate);
    } else if (meeting.repeat === "daily") {
      occurrenceDate = new Date(firstDate);
      occurrenceDate.setDate(
        firstDate.getDate() + index * meeting.interval
      );
    } else if (meeting.repeat === "weekly") {
      occurrenceDate = new Date(firstDate);
      occurrenceDate.setDate(
        firstDate.getDate() + index * meeting.interval * 7
      );
    } else if (meeting.repeat === "monthly") {
      occurrenceDate = addMonthsKeepingDay(
        firstDate,
        index * meeting.interval,
        originalDay
      );
    } else {
      break;
    }

    if (occurrenceDate > lastAllowedDate) break;
    if (untilDate && occurrenceDate > untilDate) break;

    const endDate = new Date(occurrenceDate);
    endDate.setDate(endDate.getDate() + durationDays);

    occurrences.push({
      id: `meeting-${Date.now()}-${index}`,
      type: "meeting",
      title: meeting.title,
      description: meeting.description,
      responsible: meeting.responsible,
      department: meeting.department,
      date: dateToKey(occurrenceDate),
      endDate: dateToKey(endDate),
      time: meeting.time,
      endTime: meeting.endTime,
      location: meeting.location,
      link: meeting.link,
      isRecurring: meeting.repeat !== "none",
    });
  }

  return occurrences;
}

export default function Calendario() {
  const [currentDate, setCurrentDate] = useState(
    new Date(2026, 11, 4)
  );

  const [view, setView] = useState("workweek");
  const [events, setEvents] = useState(initialEvents);

  const [visibleCalendars, setVisibleCalendars] = useState(
    calendarVisibilityDefaults
  );

  const [selectedEvent, setSelectedEvent] = useState(null);

  const [isMeetingModalOpen, setIsMeetingModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);

  const [reminderSettings, setReminderSettings] = useState(
    initialReminderSettings
  );

  const periodRange = useMemo(
    () => getPeriodRange(currentDate, view),
    [currentDate, view]
  );

  const periodLabel = `${formatDate(periodRange.start)} — ${formatDate(periodRange.end)}`;

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const calendarKey =
        event.type === "meeting" ? "meetings" : `${event.type}s`;

      return visibleCalendars[calendarKey];
    });
  }, [events, visibleCalendars]);

  const periodEvents = useMemo(() => {
    return filteredEvents.filter((event) => {
      return (
        event.date >= periodRange.start &&
        event.date <= periodRange.end
      );
    });
  }, [filteredEvents, periodRange]);

  const handleToggleCalendar = (calendarId) => {
    setVisibleCalendars((current) => ({
      ...current,
      [calendarId]: !current[calendarId],
    }));
  };

  const handleNavigate = (direction) => {
    const nextDate = new Date(currentDate);

    if (view === "month") {
      nextDate.setDate(1);
      nextDate.setMonth(nextDate.getMonth() + direction);
    } else if (view === "day") {
      nextDate.setDate(nextDate.getDate() + direction);
    } else {
      nextDate.setDate(nextDate.getDate() + direction * 7);
    }

    setCurrentDate(nextDate);
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const handleDateClick = (date) => {
    setCurrentDate(new Date(date));
    setView("day");
  };

  const handleSaveMeeting = (meeting) => {
    const newMeetings = generateMeetingSeries(meeting);

    setEvents((current) => [...current, ...newMeetings]);
    setIsMeetingModalOpen(false);
  };

  const handleSaveReminderSettings = (settings) => {
    setReminderSettings(settings);
  };

  return (
    <>
      <title>Calendário | Hossi360</title>

      <div className="space-y-6">
        {/* Cabeçalho */}
        <section>
          <h1 className="text-xl font-bold tracking-tight text-brand-900 sm:text-2xl">
            Calendário
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Organize reuniões, acompanhe actividades e consulte os
            compromissos da equipa.
          </p>
        </section>

        {/* Barra de ferramentas */}
        <CalendarToolbar
          currentDate={currentDate}
          view={view}
          onViewChange={setView}
          onNavigate={handleNavigate}
          onToday={handleToday}
          onPrint={() => setIsPrintModalOpen(true)}
          onShare={() => setIsShareModalOpen(true)}
          onReminder={() => setIsReminderModalOpen(true)}
          onNewMeeting={() => setIsMeetingModalOpen(true)}
        />

        {/* Calendário e painel lateral */}
        <div className="grid gap-6 xl:grid-cols-[250px_minmax(0,1fr)]">
          <div className="order-2 rounded-xl border border-gray-200 bg-white p-5 xl:order-1">
            <CalendarSidebar
              currentDate={currentDate}
              onDateChange={setCurrentDate}
              visibleCalendars={visibleCalendars}
              onToggleCalendar={handleToggleCalendar}
            />
          </div>

          <div className="order-1 min-w-0 space-y-4 xl:order-2">
            <CalendarGrid
              currentDate={currentDate}
              view={view}
              events={filteredEvents}
              onEventClick={setSelectedEvent}
              onDateClick={handleDateClick}
            />

            <div className="flex flex-col gap-2 border-t border-gray-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted">
                {periodEvents.length} compromisso(s) com início neste período.
              </p>

              <p className="text-xs font-medium text-muted">
                UTC+1 · Hora de Angola
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de detalhes do compromisso */}
      <CalendarEventModal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        event={selectedEvent}
      />

      {/* Modal de nova reunião */}
      <NewMeetingModal
        isOpen={isMeetingModalOpen}
        onClose={() => setIsMeetingModalOpen(false)}
        onSave={handleSaveMeeting}
      />

      {/* Modal de partilha */}
      <ShareCalendarModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        events={periodEvents}
        periodLabel={periodLabel}
      />

      {/* Modal de impressão */}
      <PrintCalendarModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        events={periodEvents}
        periodLabel={periodLabel}
        generatedDate="04/12/2026"
      />

      {/* Modal de preferências de lembrete */}
      <ReminderPreferencesModal
        isOpen={isReminderModalOpen}
        onClose={() => setIsReminderModalOpen(false)}
        settings={reminderSettings}
        onSave={handleSaveReminderSettings}
      />
    </>
  );
}
