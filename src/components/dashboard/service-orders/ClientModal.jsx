import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Input from "../../ui/Input";

export default function ClientModal({
  isOpen,
  onClose,
  client = null,
  onSave,
}) {
  const isCreating = !client;

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const clientData = {
      name: formData.get("name").trim(),
      location: formData.get("location").trim(),
      contact: formData.get("contact").trim(),
      phone: formData.get("phone").trim(),
      email: formData.get("email").trim(),
    };

    onSave?.(clientData);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isCreating ? "Cadastrar cliente" : "Dados do cliente"}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Nome"
          name="name"
          placeholder="Nome do cliente"
          defaultValue={client?.name || ""}
          required
          readOnly={!isCreating}
        />

        <Input
          label="Local da intervenção / morada"
          name="location"
          placeholder="Introduza a morada ou local"
          defaultValue={client?.location || ""}
          readOnly={!isCreating}
        />

        <Input
          label="Pessoa de contacto"
          name="contact"
          placeholder="Nome da pessoa de contacto"
          defaultValue={client?.contact || ""}
          readOnly={!isCreating}
        />

        <Input
          label="Telefone"
          name="phone"
          type="tel"
          placeholder="Número de telefone"
          defaultValue={client?.phone || ""}
          readOnly={!isCreating}
        />

        <Input
          label="E-mail"
          name="email"
          type="email"
          placeholder="Endereço de e-mail"
          defaultValue={client?.email || ""}
          readOnly={!isCreating}
        />

        {isCreating && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
            <p className="text-xs leading-5 text-amber-900">
              O registo será guardado localmente nesta demonstração. A
              sincronização com o servidor dependerá da ligação à Internet.
            </p>
          </div>
        )}

        <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={onClose}
          >
            {isCreating ? "Cancelar" : "Fechar"}
          </Button>

          {isCreating && (
            <Button type="submit" variant="primary" size="md">
              Guardar registo
            </Button>
          )}
        </div>
      </form>
    </Modal>
  );
}
