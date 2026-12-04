import { useState } from "react";

import Button from "../../components/ui/Button";

import MeetingCard from "../../components/dashboard/meetings/MeetingCard";
import MeetingDetailsModal from "../../components/dashboard/meetings/MeetingDetailsModal";
import NewMeetingModal from "../../components/dashboard/calendar/NewMeetingModal";

const initialMeetings = [
  {
    id: 1,
    title: "Gestão Estratégica, Desenvolvimento e Implementação de Software",
    date: "2026-12-02",
    time: "12:00",
    participantCount: 6,
    isRecurring: true,
    status: "Agendada",
    decisions: [],
  },
  {
    id: 2,
    title: "Reorganização, Consciencialização Profissional e Alinhamento Operacional",
    date: "2026-11-26",
    time: "11:00",
    participantCount: 4,
    isRecurring: false,
    status: "Concluído",
    code: "MEETING-4D317924",
    version: 5,
    responsible: "Jeny José",
    department: "Produção e Desenvolvimento",
    currentDeadline: "2026-11-26",
    originalDeadline: "2026-11-26",
    expectedHours: 0,
    description:
      "Promover uma reflexão conjunta sobre o desempenho individual e colectivo, avaliar os recursos e activos das empresas, identificar dificuldades, melhorar a organização interna e estabelecer novas orientações para o funcionamento e crescimento da Hossidev.",
    participants: [
      "Dionísio Francisco",
      "Edson Manuel",
      "Nsimba Afonso",
    ],
    decisions: [
      {
        text: "nao se decidiu nada",
        author: "Dionísio Francisco",
        date: "30/11/2026",
      },
      {
        text: "confirmo",
        author: "Edson Manuel",
        date: "30/11/2026",
      },
    ],
  },
  {
    id: 3,
    title: "Gestão Estratégica, Desenvolvimento e Implementação de Software.",
    date: "2026-11-27",
    time: "12:00",
    participantCount: 9,
    isRecurring: false,
    status: "Concluído",
    decisions: [],
  },
  {
    id: 4,
    title: "Gestão Estratégica, Desenvolvimento e Implementação de Software.",
    date: "2026-11-25",
    time: "12:00",
    participantCount: 8,
    isRecurring: false,
    status: "Concluído",
    decisions: [],
  },
];

export default function Reunioes() {
  const [meetings, setMeetings] = useState(initialMeetings);

  const [selectedMeeting, setSelectedMeeting] = useState(null);

  const [isNewMeetingModalOpen, setIsNewMeetingModalOpen] = useState(false);

  const handleOpenMeeting = (meeting) => {
    setSelectedMeeting(meeting);
  };

  const handleCloseMeeting = () => {
    setSelectedMeeting(null);
  };

  const handleSaveMeeting = (meetingData) => {
    const newMeeting = {
      id: Date.now(),
      title: meetingData.title,
      date: meetingData.startDate,
      time: meetingData.time || "",
      endTime: meetingData.endTime || "",
      participantCount: 0,
      participants: [],
      isRecurring: meetingData.repeat !== "none",
      status: "Agendada",
      responsible: meetingData.responsible,
      department: meetingData.department,
      description: meetingData.description,
      location: meetingData.location,
      link: meetingData.link,
      decisions: [],
    };

    setMeetings((current) => [newMeeting, ...current]);
    setIsNewMeetingModalOpen(false);
  };

  const handleSaveDecision = (meetingId, decisionText) => {
    const newDecision = {
      text: decisionText,
      author: "Nsimba Afonso",
      date: new Date().toLocaleDateString("pt-PT"),
    };

    setMeetings((current) =>
      current.map((meeting) =>
        meeting.id === meetingId
          ? {
              ...meeting,
              decisions: [...(meeting.decisions || []), newDecision],
            }
          : meeting
      )
    );

    setSelectedMeeting((current) =>
      current?.id === meetingId
        ? {
            ...current,
            decisions: [...(current.decisions || []), newDecision],
          }
        : current
    );
  };

  return (
    <>
      <title>Reuniões | Hossi360</title>

      <div className="space-y-6">
        {/* Cabeçalho */}
        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-brand-900 sm:text-2xl">
              Reuniões
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
              Organize reuniões, consulte agendas, acompanhe decisões e
              mantenha o registo dos encontros da equipa.
            </p>
          </div>

          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() => setIsNewMeetingModalOpen(true)}
          >
            <i className="fas fa-plus mr-2 text-xs" />
            Agendar reunião
          </Button>
        </section>

        {/* Lista de reuniões */}
        <section className="space-y-4">
          {meetings.map((meeting) => (
            <MeetingCard
              key={meeting.id}
              meeting={meeting}
              onOpen={handleOpenMeeting}
            />
          ))}
        </section>
      </div>

      {/* Detalhes da reunião */}
      <MeetingDetailsModal
        isOpen={Boolean(selectedMeeting)}
        onClose={handleCloseMeeting}
        meeting={selectedMeeting}
        onSaveDecision={handleSaveDecision}
      />

      {/* Agendar reunião */}
      <NewMeetingModal
        isOpen={isNewMeetingModalOpen}
        onClose={() => setIsNewMeetingModalOpen(false)}
        onSave={handleSaveMeeting}
      />
    </>
  );
}
