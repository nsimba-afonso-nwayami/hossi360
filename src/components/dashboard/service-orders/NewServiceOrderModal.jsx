import { useState } from "react";

import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import Textarea from "../../ui/Textarea";

const responsibleOptions = [
  { value: "Nsimba Afonso", label: "Nsimba Afonso" },
  { value: "Dionísio Francisco", label: "Dionísio Francisco" },
];

const clientOptions = [
  { value: "GWIC", label: "GWIC" },
];

const equipmentOptions = [
  { value: "", label: "Sem equipamento" },
];

const priorityOptions = [
  { value: "Baixa", label: "Baixa" },
  { value: "Média", label: "Média" },
  { value: "Alta", label: "Alta" },
  { value: "Urgente", label: "Urgente" },
];

const serviceTypeOptions = [
  { value: "", label: "Por registar" },
  { value: "Preventiva", label: "Preventiva" },
  { value: "Correctiva", label: "Correctiva" },
  { value: "Instalação", label: "Instalação" },
  { value: "Diagnóstico", label: "Diagnóstico" },
  { value: "Outro", label: "Outro" },
];

const technicalAreaOptions = [
  { value: "", label: "Por registar" },
  { value: "Rede / fibra", label: "Rede / fibra" },
  { value: "Internet / voz", label: "Internet / voz" },
  { value: "CCTV", label: "CCTV" },
  { value: "IT", label: "IT" },
  { value: "Outra", label: "Outra" },
];

const documentPriorityOptions = [
  { value: "", label: "Por registar" },
  { value: "Normal", label: "Normal" },
  { value: "Urgente", label: "Urgente" },
  { value: "Crítica", label: "Crítica" },
];

const resultOptions = [
  { value: "", label: "Por registar" },
  { value: "Concluído", label: "Concluído" },
  { value: "Parcial", label: "Parcial" },
  { value: "Pendente", label: "Pendente" },
  { value: "Não executado", label: "Não executado" },
];

const operationalStatusOptions = [
  { value: "", label: "Por registar" },
  { value: "Operacional", label: "Operacional" },
  { value: "Com limitações", label: "Com limitações" },
  { value: "Indisponível", label: "Indisponível" },
  { value: "N/A", label: "N/A" },
];

const procedureOptions = [
  { value: "", label: "Por registar" },
  { value: "Executado", label: "Executado" },
  { value: "Não aplicável", label: "Não aplicável" },
  { value: "Não executado", label: "Não executado" },
];

const procedures = [
  "Autorização de acesso e avaliação de riscos",
  "EPI e isolamento, quando aplicável",
  "Diagnóstico e registo inicial",
  "Execução conforme procedimento técnico",
  "Testes funcionais e medições finais",
  "Reposição, limpeza e evidências fotográficas",
];

function FormSection({ title, description, children }) {
  return (
    <section className="space-y-4 border-b border-gray-100 pb-6 last:border-0 last:pb-0">
      <div>
        <h3 className="text-sm font-semibold text-brand-900">{title}</h3>
        {description && (
          <p className="mt-1 text-xs leading-5 text-muted">{description}</p>
        )}
      </div>

      {children}
    </section>
  );
}

export default function NewServiceOrderModal({ isOpen, onClose }) {
  const [materials, setMaterials] = useState([]);

  const handleAddMaterial = () => {
    setMaterials((current) => [
      ...current,
      { id: Date.now(), name: "", quantity: "", unit: "" },
    ]);
  };

  const handleMaterialChange = (id, field, value) => {
    setMaterials((current) =>
      current.map((material) =>
        material.id === id ? { ...material, [field]: value } : material
      )
    );
  };

  const handleRemoveMaterial = (id) => {
    setMaterials((current) =>
      current.filter((material) => material.id !== id)
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Implementar a criação da ordem de serviço na integração com o backend.
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Nova ordem de serviço"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-7">
        <FormSection title="Dados gerais">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Input
                label="Título do serviço"
                name="title"
                placeholder="Introduza o título do serviço"
                required
              />
            </div>

            <Select
              label="Cliente"
              name="client"
              options={clientOptions}
              placeholder="Seleccione o cliente"
              required
            />

            <Select
              label="Equipamento"
              name="equipment"
              options={equipmentOptions}
            />

            <div className="sm:col-span-2">
              <Input
                label="Local da intervenção / morada"
                name="location"
                placeholder="Introduza o local da intervenção"
                required
              />
            </div>

            <Select
              label="Responsável"
              name="responsible"
              options={responsibleOptions}
              placeholder="Seleccione o responsável"
              required
            />
          </div>
        </FormSection>

        <FormSection
          title="Técnicos envolvidos"
          description="Além do responsável técnico. Alterações ficam no Histórico."
        >
          <div className="rounded-lg border border-dashed border-gray-200 bg-gray-50 px-4 py-5 text-center">
            <i className="fas fa-users text-lg text-muted" />

            <p className="mt-2 text-sm font-medium text-gray-700">
              Sem técnicos adicionais
            </p>

            <p className="mt-1 text-xs leading-5 text-muted">
              Peça ao gestor ou utilize os convites de participação.
            </p>
          </div>
        </FormSection>

        <FormSection
          title="Execução real"
          description="Registe os horários reais da intervenção quando esta acontecer."
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Início real (Angola)"
              name="actualStart"
              type="datetime-local"
            />

            <Input
              label="Fim real (Angola)"
              name="actualEnd"
              type="datetime-local"
            />
          </div>

          <p className="text-xs text-muted">
            Duração: por registar
          </p>
        </FormSection>

        <FormSection title="Planeamento">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Início previsto"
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
              <Select
                label="Prioridade"
                name="priority"
                options={priorityOptions}
                defaultValue="Média"
                required
              />
            </div>
          </div>
        </FormSection>

        <FormSection
          title="Dados para os documentos"
          description="O resultado da intervenção e o estado operacional são registados separadamente do estado interno da ordem. A prioridade documental não é preenchida automaticamente."
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Select
              label="Relatório diário / ticket — Tipo de serviço"
              name="serviceType"
              options={serviceTypeOptions}
            />

            <Select
              label="Área técnica"
              name="technicalArea"
              options={technicalAreaOptions}
            />

            <Select
              label="Prioridade no documento"
              name="documentPriority"
              options={documentPriorityOptions}
            />

            <Select
              label="Resultado da intervenção"
              name="interventionResult"
              options={resultOptions}
            />

            <div className="sm:col-span-2">
              <Select
                label="Estado operacional do serviço"
                name="operationalStatus"
                options={operationalStatusOptions}
              />
            </div>
          </div>
        </FormSection>

        <FormSection
          title="Procedimentos de actuação"
          description="Assinale apenas o que foi realizado. Utilize Não aplicável quando o procedimento não se aplica."
        >
          <div className="space-y-4">
            {procedures.map((procedure, index) => (
              <Select
                key={procedure}
                label={procedure}
                name={`procedure-${index}`}
                options={procedureOptions}
                defaultValue=""
              />
            ))}
          </div>
        </FormSection>

        <FormSection title="Enquadramento e impacto">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Textarea
              label="Problema comunicado"
              name="reportedProblem"
              placeholder="Descreva o problema comunicado"
              rows={3}
            />

            <Textarea
              label="Diagnóstico"
              name="diagnosis"
              placeholder="Registe o diagnóstico técnico"
              rows={3}
            />

            <Textarea
              label="Acções realizadas"
              name="actionsTaken"
              placeholder="Descreva as acções realizadas"
              rows={3}
            />

            <Textarea
              label="Testes e resultados antes / depois"
              name="testResults"
              placeholder="Registe os testes e resultados"
              rows={3}
            />

            <Textarea
              label="Medições"
              name="measurements"
              placeholder="Registe as medições realizadas"
              rows={3}
            />

            <Textarea
              label="Recomendações"
              name="recommendations"
              placeholder="Introduza as recomendações"
              rows={3}
            />

            <Textarea
              label="Pendências"
              name="pendingItems"
              placeholder="Registe as pendências"
              rows={3}
            />

            <Textarea
              label="Próxima acção"
              name="nextAction"
              placeholder="Descreva a próxima acção"
              rows={3}
            />

            <div className="sm:col-span-2">
              <Textarea
                label="Conclusão técnica"
                name="technicalConclusion"
                placeholder="Registe a conclusão técnica da intervenção"
                rows={4}
              />
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="requireEvidence"
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-gray-300 accent-brand-900"
            />

            <span className="text-sm font-medium text-gray-800">
              Exigir evidência para concluir
            </span>
          </label>
        </FormSection>

        <FormSection title="Materiais utilizados">
          <div className="space-y-4">
            {materials.map((material) => (
              <div
                key={material.id}
                className="grid grid-cols-1 items-end gap-3 rounded-lg border border-gray-200 p-4 sm:grid-cols-[1fr_120px_120px_auto]"
              >
                <Input
                  label="Material"
                  name={`material-${material.id}`}
                  placeholder="Nome do material"
                  value={material.name}
                  onChange={(event) =>
                    handleMaterialChange(
                      material.id,
                      "name",
                      event.target.value
                    )
                  }
                />

                <Input
                  label="Quantidade"
                  name={`quantity-${material.id}`}
                  type="number"
                  min="1"
                  placeholder="Quantidade"
                  value={material.quantity}
                  onChange={(event) =>
                    handleMaterialChange(
                      material.id,
                      "quantity",
                      event.target.value
                    )
                  }
                />

                <Input
                  label="Unidade"
                  name={`unit-${material.id}`}
                  placeholder="Ex.: unidade"
                  value={material.unit}
                  onChange={(event) =>
                    handleMaterialChange(
                      material.id,
                      "unit",
                      event.target.value
                    )
                  }
                />

                <button
                  type="button"
                  onClick={() => handleRemoveMaterial(material.id)}
                  aria-label="Remover material"
                  className="mb-1 flex h-10 w-10 items-center justify-center rounded-md text-red-600 transition-colors hover:bg-red-50"
                >
                  <i className="fas fa-trash text-sm" />
                </button>
              </div>
            ))}

            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={handleAddMaterial}
            >
              <i className="fas fa-plus mr-2 text-xs" />
              Adicionar material
            </Button>
          </div>
        </FormSection>

        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-start gap-3">
            <i className="fas fa-wifi mt-0.5 text-amber-700" />

            <p className="text-xs leading-5 text-amber-900">
              Sem Internet, pode guardar a execução técnica de ordens existentes
              no cofre cifrado. Novas ordens, atribuições e alterações do estado
              requerem ligação. As evidências ficam na própria ordem.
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
            <i className="fas fa-plus mr-2 text-xs" />
            Criar ordem de serviço
          </Button>
        </div>
      </form>
    </Modal>
  );
}