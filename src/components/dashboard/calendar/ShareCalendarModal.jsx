import { useState } from "react";
import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Select from "../../ui/Select";

function escapeICS(value = "") {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function formatICSDate(date) {
  return date.replaceAll("-", "");
}

function formatICSTime(date, time) {
  return `${formatICSDate(date)}T${time.replace(":", "")}00`;
}

function createICS(events) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Hossi360//Calendario//PT",
    "CALSCALE:GREGORIAN",
    "X-WR-TIMEZONE:Africa/Luanda",
  ];

  events.forEach((event) => {
    lines.push("BEGIN:VEVENT");
    lines.push(`UID:${event.id}@hossi360`);
    lines.push(`DTSTAMP:${formatICSDate("2026-12-04")}T000000`);

    if (event.time) {
      lines.push(`DTSTART:${formatICSTime(event.date, event.time)}`);

      if (event.endTime) {
        const endDate = event.endDate || event.date;
        lines.push(`DTEND:${formatICSTime(endDate, event.endTime)}`);
      }
    } else {
      const start = new Date(`${event.date}T12:00:00`);
      const end = new Date(start);
      end.setDate(end.getDate() + 1);

      lines.push(`DTSTART;VALUE=DATE:${formatICSDate(event.date)}`);
      lines.push(
        `DTEND;VALUE=DATE:${formatICSDate(
          `${end.getFullYear()}-${String(end.getMonth() + 1).padStart(2, "0")}-${String(end.getDate()).padStart(2, "0")}`
        )}`
      );
    }

    lines.push(`SUMMARY:${escapeICS(event.title)}`);
    lines.push("END:VEVENT");
  });

  lines.push("END:VCALENDAR");

  return lines.join("\r\n");
}

export default function ShareCalendarModal({
  isOpen,
  onClose,
  events = [],
  periodLabel,
}) {
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");

  const departments = [
    { value: "Produção e Desenvolvimento", label: "Produção e Desenvolvimento" },
    { value: "Comercial e Marketing", label: "Comercial e Marketing" },
    { value: "Administrativo", label: "Administrativo" },
  ];

  const internalLink = window.location.href;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(internalLink);
      window.alert("Ligação interna copiada.");
    } catch {
      window.alert("Não foi possível copiar a ligação neste navegador.");
    }
  };

  const handleDepartmentShare = () => {
    if (!department) return;

    const subject = encodeURIComponent("Partilha do calendário Hossi360");
    const body = encodeURIComponent(
      `Foi solicitada a partilha do calendário com o departamento ${department}.\n\nPeríodo: ${periodLabel}\nCompromissos: ${events.length}\n\nLigação interna: ${internalLink}`
    );

    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const handleEmailShare = () => {
    if (!email.trim()) return;

    const subject = encodeURIComponent("Calendário Hossi360");
    const body = encodeURIComponent(
      `Consulte os compromissos do calendário Hossi360.\n\nPeríodo: ${periodLabel}\nCompromissos: ${events.length}\n\nLigação: ${internalLink}`
    );

    window.location.href = `mailto:${encodeURIComponent(email.trim())}?subject=${subject}&body=${body}`;
  };

  const handleDownloadICS = () => {
    const content = createICS(events);
    const blob = new Blob([content], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "calendario-hossi360.ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Escolha como partilhar"
      size="lg"
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-background px-4 py-3">
          <div>
            <p className="text-sm font-medium text-gray-800">
              Período e filtros actuais
            </p>
            <p className="mt-1 text-xs text-muted">{periodLabel}</p>
          </div>
          <span className="text-sm font-semibold text-brand-900">
            {events.length} compromisso(s)
          </span>
        </div>

        <section className="space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Partilhar com departamento
            </h3>
            <p className="mt-1 text-xs leading-5 text-muted">
              Prepare uma mensagem para partilhar o calendário com um departamento.
            </p>
          </div>

          <Select
            name="department"
            options={departments}
            value={department}
            onChange={setDepartment}
            placeholder="Seleccione o departamento"
          />

          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={handleDepartmentShare}
            disabled={!department}
          >
            <i className="fas fa-users mr-2 text-xs" />
            Partilhar com departamento
          </Button>
        </section>

        <div className="border-t border-gray-100" />

        <section className="space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Enviar por e-mail
            </h3>
            <p className="mt-1 text-xs leading-5 text-muted">
              Prepare um e-mail com a ligação e o período seleccionado.
            </p>
          </div>

          <Input
            label="Endereço de e-mail"
            name="email"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="exemplo@empresa.com"
          />

          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={handleEmailShare}
            disabled={!email.trim()}
          >
            <i className="fas fa-envelope mr-2 text-xs" />
            Enviar por e-mail
          </Button>
        </section>

        <div className="border-t border-gray-100" />

        <section className="space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Ligação interna
            </h3>
            <p className="mt-1 text-xs leading-5 text-muted">
              Para colegas que já têm acesso à empresa. A ligação não concede
              novas permissões: cada pessoa verá os seus próprios compromissos
              autorizados.
            </p>
          </div>

          <div className="flex flex-col gap-2 rounded-lg border border-gray-200 bg-gray-50 p-3 sm:flex-row sm:items-center">
            <p className="min-w-0 flex-1 truncate text-xs text-muted">
              {internalLink}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopyLink}
            >
              <i className="fas fa-copy mr-2 text-xs" />
              Copiar ligação interna
            </Button>
          </div>
        </section>

        <div className="border-t border-gray-100" />

        <section className="space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Ficheiro de calendário (.ics)
            </h3>
            <p className="mt-1 text-xs leading-5 text-muted">
              Para adicionar ao Outlook ou a outra agenda. Inclui títulos,
              tipos, datas e horários visíveis, sem documentos, descrições
              privadas ou lista de participantes. Reveja o conteúdo antes de
              enviar o ficheiro a outras pessoas.
            </p>
          </div>

          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={handleDownloadICS}
          >
            <i className="fas fa-download mr-2 text-xs" />
            Descarregar calendário .ics
          </Button>
        </section>

        <div className="flex justify-end border-t border-gray-100 pt-4">
          <Button type="button" variant="outline" size="md" onClick={onClose}>
            Fechar
          </Button>
        </div>
      </div>
    </Modal>
  );
}
