import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Select from "../../ui/Select";

const categoryOptions = [
  { value: "Férias", label: "Férias" },
  { value: "Formação", label: "Formação" },
  { value: "Indisponibilidade", label: "Indisponibilidade" },
  { value: "Falta", label: "Falta" },
];

export default function RegisterAbsenceModal({
  isOpen,
  onClose,
  onSave,
}) {
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const startDate = formData.get("startDate");
    const endDate = formData.get("endDate");

    if (endDate < startDate) return;

    onSave({
      startDate,
      endDate,
      category: formData.get("category"),
    });

    event.currentTarget.reset();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Registar ausência"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Data inicial"
            name="startDate"
            type="date"
            required
          />

          <Input
            label="Data final"
            name="endDate"
            type="date"
            required
          />
        </div>

        <Select
          label="Categoria"
          name="category"
          options={categoryOptions}
          placeholder="Seleccione uma categoria"
          required
        />

        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <p className="text-xs leading-5 text-amber-900">
            Registo para a sua conta, sujeito a aprovação. Evite informações
            médicas ou pessoais.
          </p>
        </div>

        <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={onClose}
          >
            Cancelar
          </Button>

          <Button type="submit" variant="primary" size="md">
            Enviar para aprovação
          </Button>
        </div>
      </form>
    </Modal>
  );
}
