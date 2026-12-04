import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import Textarea from "../../ui/Textarea";

const responsibleOptions = [
  { value: "Nsimba Afonso", label: "Nsimba Afonso" },
  { value: "Dionísio Francisco", label: "Dionísio Francisco" },
];

const departmentOptions = [
  { value: "", label: "Sem departamento" },
  {
    value: "Produção e Desenvolvimento",
    label: "Produção e Desenvolvimento",
  },
  { value: "Comercial e Marketing", label: "Comercial e Marketing" },
  { value: "Administrativo", label: "Administrativo" },
];

const planOptions = [
  { value: "", label: "Sem plano associado" },
  {
    value: "Reunião semanal com a equipa",
    label: "Reunião semanal com a equipa",
  },
  {
    value:
      "Finalização das Verificações Técnicas das Plataformas WeCiwa e Hossi360",
    label:
      "Finalização das Verificações Técnicas das Plataformas WeCiwa e Hossi360",
  },
  {
    value:
      "Finalizar as verificações técnicas e operacionais do aplicativo WeCiwa",
    label:
      "Finalizar as verificações técnicas e operacionais do aplicativo WeCiwa",
  },
];

const priorityOptions = [
  { value: "Média", label: "Média" },
  { value: "Baixa", label: "Baixa" },
  { value: "Alta", label: "Alta" },
  { value: "Urgente", label: "Urgente" },
];

export default function NewActivityModal({ isOpen, onClose }) {
  const handleSubmit = (event) => {
    event.preventDefault();

    // Implementar a criação da actividade na integração com o backend.
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Nova actividade"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Dados principais */}
        <div className="space-y-4">
          <Input
            label="Título"
            name="title"
            placeholder="Introduza o título da actividade"
            required
          />

          <Textarea
            label="Descrição"
            name="description"
            placeholder="Descreva os objectivos e detalhes da actividade"
            rows={4}
          />
        </div>

        {/* Responsável e departamento */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="Responsável"
            name="responsible"
            options={responsibleOptions}
            placeholder="Seleccione o responsável"
            required
          />

          <Select
            label="Departamento"
            name="department"
            options={departmentOptions}
            placeholder="Seleccione o departamento"
          />
        </div>

        {/* Plano e prioridade */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="Plano"
            name="plan"
            options={planOptions}
            placeholder="Seleccione um plano"
          />

          <Select
            label="Prioridade"
            name="priority"
            options={priorityOptions}
            defaultValue="Média"
            required
          />
        </div>

        {/* Datas e duração */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Data de início"
            name="startDate"
            type="date"
            required
          />

          <Input
            label="Prazo"
            name="deadline"
            type="date"
            required
          />

          <div className="sm:col-span-2">
            <Input
              label="Horas de trabalho previstas (opcional)"
              name="estimatedHours"
              type="number"
              min="1"
              placeholder="Ex.: 8"
            />
          </div>
        </div>

        {/* Opções de conclusão */}
        <div className="space-y-4 border-t border-gray-100 pt-5">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="requireEvidence"
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-gray-300 accent-brand-900"
            />

            <span>
              <span className="block text-sm font-medium text-gray-800">
                Exigir evidência para concluir
              </span>

              <span className="mt-1 block text-xs leading-5 text-muted">
                O responsável deverá apresentar evidências antes de concluir a
                actividade.
              </span>
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="requireSupervisorValidation"
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-gray-300 accent-brand-900"
            />

            <span>
              <span className="block text-sm font-medium text-gray-800">
                Exigir validação do supervisor na conclusão
              </span>

              <span className="mt-1 block text-xs leading-5 text-muted">
                A conclusão ficará sujeita à aprovação do supervisor.
              </span>
            </span>
          </label>
        </div>

        {/* Botões */}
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
            Criar actividade
          </Button>
        </div>
      </form>
    </Modal>
  );
}