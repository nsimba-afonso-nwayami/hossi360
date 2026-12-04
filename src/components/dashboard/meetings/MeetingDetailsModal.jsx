import { useState } from "react";

import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Textarea from "../../ui/Textarea";

function formatDate(value) {
  if (!value) return "Não indicado";

  return new Date(`${value}T12:00:00`).toLocaleDateString("pt-PT", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function DetailItem({ label, children }) {
  return (
    <div>
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 text-sm font-medium text-gray-800">
        {children || "Não indicado"}
      </p>
    </div>
  );
}

export default function MeetingDetailsModal({
  isOpen,
  onClose,
  meeting,
  onSaveDecision,
}) {
  const [activeTab, setActiveTab] = useState("agenda");
  const [decision, setDecision] = useState("");
  const [showDecisionForm, setShowDecisionForm] = useState(false);

  if (!meeting) return null;

  const handleClose = () => {
    setActiveTab("agenda");
    setDecision("");
    setShowDecisionForm(false);
    onClose();
  };

  const handleSaveDecision = () => {
    if (!decision.trim()) return;

    onSaveDecision?.(meeting.id, decision.trim());
    setDecision("");
    setShowDecisionForm(false);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Agenda da reunião"
      size="lg"
    >
      <div className="space-y-6">
        {/* Identificação */}
        <div>
          <h3 className="text-lg font-semibold leading-7 text-brand-900">
            {meeting.title}
          </h3>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
            <span>
              <i className="far fa-calendar mr-2" />
              {formatDate(meeting.date)}
            </span>

            <span>
              <i className="far fa-clock mr-2" />
              {meeting.time || "Sem horário"}
            </span>

            <span>Hora de Angola</span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-green-50 px-3 py-1 text-[11px] font-semibold text-green-700">
              {meeting.status || "Agendada"}
            </span>

            {meeting.isRecurring && (
              <span className="rounded-full bg-blue-50 px-3 py-1 text-[11px] font-medium text-blue-700">
                <i className="fas fa-redo-alt mr-1.5" />
                Recorrente
              </span>
            )}
          </div>
        </div>

        {/* Código e versão */}
        <div className="rounded-lg bg-background p-4">
          <p className="text-xs font-medium text-gray-700">
            {meeting.code || "Código ainda não atribuído"}
          </p>
          {meeting.version && (
            <p className="mt-1 text-xs text-muted">
              Versão {meeting.version}
            </p>
          )}
        </div>

        {/* Separadores */}
        <div className="flex flex-wrap gap-5 border-b border-gray-200">
          <button
            type="button"
            onClick={() => setActiveTab("agenda")}
            className={`cursor-pointer border-b-2 pb-3 text-xs font-semibold transition-colors ${
              activeTab === "agenda"
                ? "border-brand-900 text-brand-900"
                : "border-transparent text-muted hover:text-brand-900"
            }`}
          >
            Repetição e agenda
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("participants")}
            className={`cursor-pointer border-b-2 pb-3 text-xs font-semibold transition-colors ${
              activeTab === "participants"
                ? "border-brand-900 text-brand-900"
                : "border-transparent text-muted hover:text-brand-900"
            }`}
          >
            Convites e presença
          </button>
        </div>

        {activeTab === "agenda" && (
          <div className="space-y-6">
            {/* Objectivos */}
            <section>
              <h4 className="text-sm font-semibold text-gray-900">
                Agenda e objectivos
              </h4>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                {meeting.description || "Sem agenda ou objectivos registados."}
              </p>
            </section>

            {/* Informações */}
            <section>
              <h4 className="mb-4 text-sm font-semibold text-gray-900">
                Informações da reunião
              </h4>

              <div className="grid gap-5 sm:grid-cols-2">
                <DetailItem label="Responsável">
                  {meeting.responsible}
                </DetailItem>

                <DetailItem label="Departamento">
                  {meeting.department}
                </DetailItem>

                <DetailItem label="Prazo actual">
                  {formatDate(meeting.currentDeadline || meeting.date)}
                </DetailItem>

                <DetailItem label="Prazo original">
                  {formatDate(meeting.originalDeadline || meeting.date)}
                </DetailItem>

                <DetailItem label="Horas de trabalho previstas">
                  {meeting.expectedHours ?? "Não indicado"}{" "}
                  {meeting.expectedHours !== undefined ? "horas" : ""}
                </DetailItem>

                <DetailItem label="Local">
                  {meeting.location}
                </DetailItem>
              </div>
            </section>

            {/* Acta */}
            <section>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="text-sm font-semibold text-gray-900">
                  Acta e decisões
                </h4>

                {!showDecisionForm && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShowDecisionForm(true)}
                  >
                    <i className="fas fa-plus mr-2 text-xs" />
                    Registar decisão
                  </Button>
                )}
              </div>

              <div className="mt-4 space-y-3">
                {meeting.decisions?.length > 0 ? (
                  meeting.decisions.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-gray-100 p-4"
                    >
                      <p className="text-sm leading-6 text-gray-700">
                        {item.text}
                      </p>

                      <p className="mt-2 text-[11px] text-muted">
                        {item.author} · {item.date}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="rounded-lg bg-background p-4 text-sm text-muted">
                    Ainda não existem decisões registadas.
                  </p>
                )}
              </div>

              {showDecisionForm && (
                <div className="mt-4 space-y-3 rounded-lg border border-gray-200 p-4">
                  <Textarea
                    label="Nova decisão"
                    name="decision"
                    rows={3}
                    value={decision}
                    onChange={(event) => setDecision(event.target.value)}
                    placeholder="Descreva a decisão tomada na reunião..."
                  />

                  <div className="flex justify-end gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setShowDecisionForm(false);
                        setDecision("");
                      }}
                    >
                      Cancelar
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      disabled={!decision.trim()}
                      onClick={handleSaveDecision}
                    >
                      Guardar decisão
                    </Button>
                  </div>
                </div>
              )}
            </section>

            {/* Documentos */}
            <section>
              <h4 className="text-sm font-semibold text-gray-900">
                Documentos associados
              </h4>

              <p className="mt-2 text-xs leading-6 text-muted">
                Referências ao original e à versão actual. O acesso depende
                das permissões do ficheiro no Drive.
              </p>

              <div className="mt-3 rounded-lg border border-dashed border-gray-200 p-5 text-center">
                <i className="far fa-folder-open text-2xl text-gray-300" />
                <p className="mt-2 text-sm font-medium text-gray-600">
                  Sem documentos associados.
                </p>
              </div>
            </section>
          </div>
        )}

        {activeTab === "participants" && (
          <section className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-gray-900">
                Participantes
              </h4>
              <p className="mt-1 text-xs text-muted">
                {meeting.participantCount} participantes registados.
              </p>
            </div>

            {meeting.participants?.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {meeting.participants.map((participant, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 py-3"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-900/10 text-xs font-semibold text-brand-900">
                      {participant.charAt(0).toUpperCase()}
                    </div>

                    <p className="text-sm font-medium text-gray-800">
                      {participant}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-lg bg-background p-5 text-center">
                <i className="fas fa-users text-xl text-gray-300" />
                <p className="mt-2 text-sm text-muted">
                  A lista de participantes ainda não está disponível.
                </p>
              </div>
            )}
          </section>
        )}

        <div className="flex justify-end border-t border-gray-100 pt-4">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={handleClose}
          >
            Fechar
          </Button>
        </div>
      </div>
    </Modal>
  );
}
