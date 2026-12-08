import { useState } from "react";

import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import Textarea from "../../ui/Textarea";

const initialFormData = {
  subject: "",
  category: "",
  department: "",
  priority: "média",
  deadline: "",
  description: "",
};

export default function NewSupportRequestModal({
  isOpen,
  onClose,
  onSubmit,
}) {
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit(formData);
    setFormData(initialFormData);
    onClose();
  };

  const departmentOptions = [
    {
      value: "Produção e Desenvolvimento",
      label: "Produção e Desenvolvimento",
    },
    {
      value: "Comercial e Marketing",
      label: "Comercial e Marketing",
    },
    {
      value: "Administrativo",
      label: "Administrativo",
    },
  ];

  const categoryOptions = [
    { value: "TI", label: "TI" },
    { value: "Manutenção", label: "Manutenção" },
    { value: "Administração", label: "Administração" },
    { value: "Materiais", label: "Materiais" },
  ];

  const priorityOptions = [
    { value: "baixa", label: "Baixa" },
    { value: "média", label: "Média" },
    { value: "alta", label: "Alta" },
    { value: "urgente", label: "Urgente" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Novo pedido de suporte"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Assunto"
          name="subject"
          placeholder="Descreva brevemente o pedido"
          value={formData.subject}
          onChange={handleChange}
          required
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="Categoria"
            name="category"
            placeholder="Seleccione uma categoria"
            options={categoryOptions}
            value={formData.category}
            onChange={handleChange}
            required
          />

          <Select
            label="Departamento destinatário"
            name="department"
            placeholder="Seleccione"
            options={departmentOptions}
            value={formData.department}
            onChange={handleChange}
            required
          />

          <Select
            label="Prioridade"
            name="priority"
            options={priorityOptions}
            value={formData.priority}
            onChange={handleChange}
            required
          />

          <Input
            label="Prazo solicitado (opcional)"
            name="deadline"
            type="date"
            value={formData.deadline}
            onChange={handleChange}
          />
        </div>

        <Textarea
          label="Descrição"
          name="description"
          placeholder="Apresente os detalhes do pedido e explique o que necessita..."
          rows={5}
          value={formData.description}
          onChange={handleChange}
          required
        />

        <div className="rounded-lg border border-blue-100 bg-blue-50/70 p-4">
          <div className="flex items-start gap-3">
            <i className="fas fa-info-circle mt-0.5 text-blue-600" />

            <p className="text-xs leading-5 text-blue-800">
              O pedido será enviado à gestão do departamento. Necessita de
              ligação ao servidor.
            </p>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={onClose}
          >
            Cancelar
          </Button>

          <Button type="submit" variant="primary" size="md">
            <i className="fas fa-paper-plane mr-2 text-xs" />
            Enviar pedido
          </Button>
        </div>
      </form>
    </Modal>
  );
}