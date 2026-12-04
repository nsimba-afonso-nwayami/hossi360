import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import Textarea from "../../ui/Textarea";

const responsibleOptions = [
  { value: "nsimba-afonso", label: "Nsimba Afonso" },
  { value: "dionisio-francisco", label: "Dionísio Francisco" },
];

const departmentOptions = [
  { value: "sem-departamento", label: "Sem departamento" },
  {
    value: "producao-desenvolvimento",
    label: "Produção e Desenvolvimento",
  },
  {
    value: "comercial-marketing",
    label: "Comercial e Marketing",
  },
  { value: "administrativo", label: "Administrativo" },
];

const planOptions = [
  { value: "sem-plano", label: "Sem plano associado" },
  {
    value: "reuniao-semanal",
    label: "Reunião semanal com a equipa",
  },
  {
    value: "verificacoes-weciwa-hossi360",
    label:
      "Finalização das Verificações Técnicas das Plataformas WeCiwa e Hossi360",
  },
  {
    value: "verificacoes-aplicativo-weciwa",
    label:
      "Finalizar as verificações técnicas e operacionais do aplicativo WeCiwa",
  },
];

const priorityOptions = [
  { value: "media", label: "Média" },
  { value: "baixa", label: "Baixa" },
  { value: "alta", label: "Alta" },
  { value: "urgente", label: "Urgente" },
];

export default function NewActivityModal({ isOpen, onClose }) {
  const handleSubmit = (event) => {
    event.preventDefault();

    // Aguardar integração com o backend para cadastrar a actividade.
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Nova actividade"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Informações principais */}
        <div>
          <h3 className="mb-4 text-sm font-semibold text-brand-900">
            Informações da actividade
          </h3>

          <div className="space-y-4">
            <Input
              label="Título"
              name="titulo"
              placeholder="Introduza o título da actividade"
              required
            />

            <Textarea
              label="Descrição"
              name="descricao"
              placeholder="Descreva os detalhes da actividade"
              rows={4}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Select
                label="Responsável"
                name="responsavel"
                options={responsibleOptions}
                placeholder="Selecione o responsável"
                required
              />

              <Select
                label="Departamento"
                name="departamento"
                options={departmentOptions}
                defaultValue="sem-departamento"
              />

              <div className="sm:col-span-2">
                <Select
                  label="Plano"
                  name="plano"
                  options={planOptions}
                  defaultValue="sem-plano"
                />
              </div>

              <Select
                label="Prioridade"
                name="prioridade"
                options={priorityOptions}
                defaultValue="media"
                required
              />
            </div>
          </div>
        </div>

        {/* Planeamento */}
        <div>
          <h3 className="mb-4 border-t border-gray-100 pt-5 text-sm font-semibold text-brand-900">
            Planeamento e prazos
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Data de início"
              name="dataInicio"
              type="date"
              required
            />

            <Input
              label="Prazo"
              name="prazo"
              type="date"
              required
            />

            <div className="sm:col-span-2">
              <Input
                label="Horas de trabalho previstas (opcional)"
                name="horasPrevistas"
                type="number"
                placeholder="Ex.: 8"
                min="0"
                step="0.5"
              />
            </div>
          </div>
        </div>

        {/* Regras de conclusão */}
        <div>
          <h3 className="mb-4 border-t border-gray-100 pt-5 text-sm font-semibold text-brand-900">
            Regras de conclusão
          </h3>

          <div className="space-y-4">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                name="exigirEvidencia"
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-gray-300 accent-brand-900"
              />

              <span>
                <span className="block text-sm font-medium text-gray-700">
                  Exigir evidência para concluir
                </span>
                <span className="mt-1 block text-xs leading-5 text-muted">
                  O responsável deverá apresentar uma evidência antes de
                  concluir a actividade.
                </span>
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                name="exigirValidacao"
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-gray-300 accent-brand-900"
              />

              <span>
                <span className="block text-sm font-medium text-gray-700">
                  Exigir validação do supervisor na conclusão
                </span>
                <span className="mt-1 block text-xs leading-5 text-muted">
                  A conclusão da actividade ficará sujeita à validação do
                  supervisor.
                </span>
              </span>
            </label>
          </div>
        </div>

        {/* Acções */}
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
            Cadastrar actividade
          </Button>
        </div>
      </form>
    </Modal>
  );
}