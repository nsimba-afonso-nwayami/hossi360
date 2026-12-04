import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import Textarea from "../../ui/Textarea";

const responsibleOptions = [
  { value: "Nsimba Afonso", label: "Nsimba Afonso" },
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

const planTypeOptions = [
  { value: "Individual", label: "Individual" },
  { value: "Departamental", label: "Departamental" },
  { value: "Interdepartamental", label: "Interdepartamental" },
];

const periodOptions = [
  { value: "Semanal", label: "Semanal" },
  { value: "Diário", label: "Diário" },
  { value: "Mensal", label: "Mensal" },
  { value: "Personalizado", label: "Personalizado" },
];

export default function NewPlanModal({ isOpen, onClose }) {
  const handleSubmit = (event) => {
    event.preventDefault();

    // Integrar a criação e gravação do plano com o backend.
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Novo plano"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Informações gerais */}
        <section>
          <h3 className="mb-4 text-sm font-semibold text-brand-900">
            Informações gerais
          </h3>

          <div className="space-y-4">
            <Input
              label="Título"
              name="title"
              placeholder="Introduza o título do plano"
              required
            />

            <Textarea
              label="Descrição"
              name="description"
              placeholder="Descreva o objectivo e os detalhes do plano"
              rows={3}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Select
                label="Responsável"
                name="responsible"
                options={responsibleOptions}
                placeholder="Selecione o responsável"
                required
              />

              <Select
                label="Departamento"
                name="department"
                options={departmentOptions}
                defaultValue=""
              />

              <Select
                label="Tipo de plano"
                name="type"
                options={planTypeOptions}
                placeholder="Selecione o tipo"
                required
              />

              <Select
                label="Período"
                name="period"
                options={periodOptions}
                placeholder="Selecione o período"
                required
              />
            </div>
          </div>
        </section>

        {/* Visibilidade */}
        <section className="rounded-lg border border-gray-200 bg-gray-50 p-4">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="restrictedVisibility"
              className="mt-0.5 h-4 w-4 shrink-0 accent-brand-900"
            />

            <span>
              <span className="block text-sm font-medium text-gray-800">
                Acesso restrito
              </span>

              <span className="mt-1 block text-xs leading-5 text-muted">
                Apenas pessoas autorizadas podem visualizar este plano.
              </span>
            </span>
          </label>
        </section>

        {/* Planeamento */}
        <section>
          <h3 className="mb-4 text-sm font-semibold text-brand-900">
            Planeamento
          </h3>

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
                placeholder="Ex.: 40"
                min="1"
              />
            </div>
          </div>
        </section>

        {/* Condições de conclusão */}
        <section>
          <h3 className="mb-4 text-sm font-semibold text-brand-900">
            Condições de conclusão
          </h3>

          <div className="space-y-4">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                name="requireEvidence"
                className="mt-0.5 h-4 w-4 shrink-0 accent-brand-900"
              />

              <span>
                <span className="block text-sm font-medium text-gray-800">
                  Exigir evidência para concluir
                </span>

                <span className="mt-1 block text-xs text-muted">
                  O responsável deverá apresentar evidências da conclusão.
                </span>
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                name="requireSupervisorApproval"
                className="mt-0.5 h-4 w-4 shrink-0 accent-brand-900"
              />

              <span>
                <span className="block text-sm font-medium text-gray-800">
                  Exigir validação do supervisor na conclusão
                </span>

                <span className="mt-1 block text-xs text-muted">
                  A conclusão dependerá da validação do supervisor.
                </span>
              </span>
            </label>
          </div>
        </section>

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
            Criar plano
          </Button>
        </div>
      </form>
    </Modal>
  );
}