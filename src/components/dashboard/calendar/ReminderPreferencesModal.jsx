import Modal from "../../ui/Modal";
import Button from "../../ui/Button";

const reminderOptions = [
  { value: "5", label: "5 minutos" },
  { value: "10", label: "10 minutos" },
  { value: "15", label: "15 minutos" },
  { value: "20", label: "20 minutos" },
  { value: "30", label: "30 minutos" },
  { value: "60", label: "1 hora" },
  { value: "1440", label: "1 dia" },
];

export default function ReminderPreferencesModal({
  isOpen,
  onClose,
  settings,
  onSave,
}) {
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    onSave({
      advance: formData.get("advance"),
      platformNotification: formData.get("platformNotification") === "on",
      emailReminder: formData.get("emailReminder") === "on",
    });

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Preferências de lembrete"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <section>
          <label
            htmlFor="advance"
            className="mb-2 block text-sm font-medium text-gray-800"
          >
            Antecedência
          </label>

          <select
            id="advance"
            name="advance"
            defaultValue={settings.advance}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/10"
          >
            {reminderOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-900">
            Canais de notificação
          </h3>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="platformNotification"
              defaultChecked={settings.platformNotification}
              className="mt-0.5 h-4 w-4 accent-[#315E09]"
            />
            <span>
              <span className="block text-sm font-medium text-gray-800">
                Notificação na plataforma
              </span>
              <span className="mt-1 block text-xs text-muted">
                Receber um aviso dentro do Hossi360.
              </span>
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="emailReminder"
              defaultChecked={settings.emailReminder}
              className="mt-0.5 h-4 w-4 accent-[#315E09]"
            />
            <span>
              <span className="block text-sm font-medium text-gray-800">
                Lembrete por e-mail da conta
              </span>
              <span className="mt-1 block text-xs text-muted">
                Receber o lembrete no endereço de e-mail associado à conta.
              </span>
            </span>
          </label>
        </section>

        <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
          <p className="text-xs leading-5 text-blue-900">
            Preferências pessoais nesta empresa. Não recebe lembretes de
            reuniões que recusou, canceladas ou concluídas. Sem canais
            seleccionados, os lembretes ficam desactivados. No local, os
            e-mails são simulados.
          </p>
        </div>

        <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
          <Button type="button" variant="outline" size="md" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" variant="primary" size="md">
            <i className="fas fa-save mr-2 text-xs" />
            Guardar preferências
          </Button>
        </div>
      </form>
    </Modal>
  );
}
