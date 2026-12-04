import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Select from "../../ui/Select";

export default function EquipmentModal({
  isOpen,
  onClose,
  onSave,
  clients = [],
}) {
  const clientOptions = clients.map((client) => ({
    value: client.name,
    label: client.name,
  }));

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const equipmentData = {
      name: formData.get("name").trim(),
      client: formData.get("client"),
      location: formData.get("location").trim(),
      model: formData.get("model").trim(),
      serialNumber: formData.get("serialNumber").trim(),
    };

    onSave?.(equipmentData);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Registar equipamento"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Nome"
          name="name"
          placeholder="Nome do equipamento"
          required
        />

        <Select
          label="Cliente"
          name="client"
          options={clientOptions}
          placeholder="Seleccione o cliente"
          required
        />

        <Input
          label="Local da intervenção / morada"
          name="location"
          placeholder="Introduza o local"
        />

        <Input
          label="Modelo"
          name="model"
          placeholder="Modelo do equipamento"
        />

        <Input
          label="Número de série"
          name="serialNumber"
          placeholder="Número de série do equipamento"
        />

        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <p className="text-xs leading-5 text-amber-900">
            O registo será guardado localmente nesta demonstração. A
            sincronização com o servidor dependerá da ligação à Internet.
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
            Registar equipamento
          </Button>
        </div>
      </form>
    </Modal>
  );
}
