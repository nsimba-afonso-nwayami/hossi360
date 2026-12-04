import { useState } from "react";

import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import Textarea from "../../ui/Textarea";

const departmentOptions = [
  { value: "", label: "Sem departamento" },
  { value: "Produção e Desenvolvimento", label: "Produção e Desenvolvimento" },
  { value: "Comercial e Marketing", label: "Comercial e Marketing" },
  { value: "Administrativo", label: "Administrativo" },
];

const repeatOptions = [
  { value: "none", label: "Não repetir" },
  { value: "daily", label: "Diariamente" },
  { value: "weekly", label: "Semanalmente" },
  { value: "monthly", label: "Mensalmente" },
];

export default function NewMeetingModal({
  isOpen,
  onClose,
  onSave,
}) {
  const [repeat, setRepeat] = useState("none");
  const [endType, setEndType] = useState("occurrences");

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const meeting = {
      title: formData.get("title").trim(),
      description: formData.get("description").trim(),
      responsible: formData.get("responsible"),
      department: formData.get("department"),
      startDate: formData.get("startDate"),
      endDate: formData.get("endDate"),
      time: formData.get("time"),
      endTime: formData.get("endTime"),
      location: formData.get("location").trim(),
      link: formData.get("link").trim(),
      repeat: formData.get("repeat"),
      interval: Number(formData.get("interval") || 1),
      endType: formData.get("endType"),
      occurrences: Number(formData.get("occurrences") || 1),
      untilDate: formData.get("untilDate"),
    };

    if (
      meeting.link &&
      !/^https:\/\//i.test(meeting.link)
    ) {
      return;
    }

    onSave(meeting);
    event.currentTarget.reset();
    setRepeat("none");
    setEndType("occurrences");
  };

  const handleClose = () => {
    setRepeat("none");
    setEndType("occurrences");
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Nova reunião"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-7">
        {/* Dados da reunião */}
        <section className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-brand-900">
              Dados da reunião
            </h3>
            <p className="mt-1 text-xs text-muted">
              Defina os principais detalhes do compromisso.
            </p>
          </div>

          <Input
            label="Título"
            name="title"
            placeholder="Título da reunião"
            required
          />

          <Textarea
            label="Agenda e objectivos"
            name="description"
            placeholder="Descreva os assuntos a tratar e os objectivos da reunião"
            rows={4}
            required
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Responsável"
              name="responsible"
              defaultValue="Nsimba Afonso"
              required
            />

            <Select
              label="Departamento"
              name="department"
              options={departmentOptions}
              defaultValue=""
            />

            <Input
              label="Data de início"
              name="startDate"
              type="date"
              required
            />

            <Input
              label="Data de fim"
              name="endDate"
              type="date"
              required
            />

            <Input
              label="Hora"
              name="time"
              type="time"
              required
            />

            <Input
              label="Hora de fim (opcional)"
              name="endTime"
              type="time"
            />

            <Input
              label="Local (opcional)"
              name="location"
              placeholder="Local da reunião"
            />

            <Input
              label="Link da reunião (opcional)"
              name="link"
              type="url"
              placeholder="https://..."
            />
          </div>

          <p className="text-[11px] leading-5 text-muted">
            Google Meet, Teams ou outra ligação HTTPS. Os participantes
            poderão abrir a reunião.
          </p>
        </section>

        {/* Repetição */}
        <section className="space-y-4 border-t border-gray-100 pt-6">
          <div>
            <h3 className="text-sm font-semibold text-brand-900">
              Repetição
            </h3>
            <p className="mt-1 text-xs text-muted">
              Configure a frequência desta reunião.
            </p>
          </div>

          <Select
            label="Repetir"
            name="repeat"
            options={repeatOptions}
            value={repeat}
            onChange={setRepeat}
          />

          {repeat !== "none" && (
            <div className="space-y-4 rounded-lg border border-gray-200 bg-background p-4">
              <Input
                label="Intervalo"
                name="interval"
                type="number"
                defaultValue="1"
                min="1"
                max="365"
                required
              />

              <div>
                <p className="mb-3 text-xs font-medium text-gray-700">
                  Terminar repetição
                </p>

                <div className="space-y-3">
                  <label className="flex cursor-pointer items-center gap-2 text-xs text-gray-700">
                    <input
                      type="radio"
                      name="endType"
                      value="occurrences"
                      checked={endType === "occurrences"}
                      onChange={() => setEndType("occurrences")}
                      className="accent-[#154400]"
                    />
                    Número de ocorrências
                  </label>

                  {endType === "occurrences" && (
                    <Input
                      label="Número de ocorrências"
                      name="occurrences"
                      type="number"
                      defaultValue="10"
                      min="1"
                      max="100"
                      required
                    />
                  )}

                  <label className="flex cursor-pointer items-center gap-2 text-xs text-gray-700">
                    <input
                      type="radio"
                      name="endType"
                      value="date"
                      checked={endType === "date"}
                      onChange={() => setEndType("date")}
                      className="accent-[#154400]"
                    />
                    Até à data
                  </label>

                  {endType === "date" && (
                    <Input
                      label="Até à data"
                      name="untilDate"
                      type="date"
                      required
                    />
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
            <p className="text-xs leading-5 text-blue-900">
              Inclui a primeira reunião. A série termina na data indicada
              ou no número escolhido, o que ocorrer primeiro. Até 100
              reuniões e um ano; hora de Angola (UTC+1). Nos meses mais
              curtos, usa o último dia do mês.
            </p>
          </div>
        </section>

        <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={handleClose}
          >
            Cancelar
          </Button>

          <Button type="submit" variant="primary" size="md">
            <i className="fas fa-calendar-plus mr-2 text-xs" />
            Guardar reunião
          </Button>
        </div>
      </form>
    </Modal>
  );
}
