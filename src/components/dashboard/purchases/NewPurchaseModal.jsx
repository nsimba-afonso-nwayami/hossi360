import { useMemo, useState } from "react";

import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import Textarea from "../../ui/Textarea";

const initialItem = {
  description: "",
  unit: "",
  quantity: "1",
  unitPrice: "",
};

const initialFormData = {
  subject: "",
  type: "",
  department: "Produção e Desenvolvimento",
  requiredDate: "",
  urgency: "Normal",
  currency: "AOA",
  costCenter: "",
  suggestedSupplier: "Por definir",
  finalApprover: "",
  client: "",
  work: "",
  internalRequest: "Sem origem em pedido interno",
  justification: "",
  items: [{ ...initialItem }],
};

const workOptions = [
  "Desenvolvimento do Novo Layout da Plataforma Hossi360",
  "Finalização das Verificações Técnicas das Plataformas WeCiwa e Hossi360",
  "Suporte Técnico à Engenheira Isabel Borges – Problemas de Atualização de E-mails no Outlook (GWIC)",
  "Suporte tecnico- Isabel Borges",
  "Verificar e testar novas funcionalidades hossi360",
  "Suporte Técnico Remoto para Sincronização e Resolução de Problemas de E-mail no Outlook – GWIC",
  "Desenvolvimento de Melhorias no Layout da Plataforma Hossi360",
  "Reunião semanal com a equipa",
  "Elaboração da Memória Descritiva do Sistema Mono Saúde",
  "Finalizar as verificações técnicas e operacionais do aplicativo WeCiwa",
  "Análise e Implementação de Melhorias de Usabilidade e Segurança no Hossi360",
  "Reestruturação e Melhoria do Website Institucional da Hossidev",
  "Suporte Técnico na Resolução de Problemas de Licenciamento do Outlook do Engenheiro Lurssen (GWIC)",
  "Suporte Técnico e Recuperação de Acesso aos E-mails Institucionais da Hossidev",
  "Melhoria da Experiência de Utilização e Fluxo de Navegação do Mono Saúde",
  "Análise de Problemas de Acessibilidade nos Perfis de Paciente e Médico do Mono Saúde",
  "Instalação e Teste de Sistemas Operativos em Computadores e Discos Rígidos",
  "Melhoria da Navegação e Experiência de Utilização da Plataforma de Línguas",
  "Análise e Prototipagem de Melhorias nos Formulários do Mono Saúde",
  "Suporte Técnico para Download e Instalação do Microsoft Project",
  "Testes e Prototipagem de Melhorias nas Telas de Autenticação do Mono Saúde",
  "Auxílio na Configuração de E-mail Profissional e Assinatura no Outlook",
  "Envio de Materiais Audiovisuais para Criação de Conteúdos e Divulgação da Hossidev",
];

export default function NewPurchaseModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState(initialFormData);

  const typeOptions = [
    { value: "Material", label: "Material" },
    { value: "Serviço", label: "Serviço" },
    { value: "Combustível", label: "Combustível" },
    { value: "Reembolso", label: "Reembolso" },
    { value: "Outra despesa", label: "Outra despesa" },
  ];

  const departmentOptions = [
    {
      value: "Produção e Desenvolvimento",
      label: "Produção e Desenvolvimento",
    },
    {
      value: "Comercial e Marketing",
      label: "Comercial e Marketing",
    },
    { value: "Administrativo", label: "Administrativo" },
  ];

  const urgencyOptions = [
    { value: "Normal", label: "Normal" },
    { value: "Urgente", label: "Urgente" },
  ];

  const currencyOptions = [
    { value: "AOA", label: "AOA" },
    { value: "USD", label: "USD" },
    { value: "EUR", label: "EUR" },
  ];

  const costCenterOptions = [
    { value: "0001 · SEDE", label: "0001 · SEDE" },
    { value: "0002 · Kizomba", label: "0002 · Kizomba" },
  ];

  const supplierOptions = [
    { value: "Por definir", label: "Por definir" },
    { value: "ZAP FIBRA", label: "ZAP FIBRA" },
  ];

  const clientOptions = [
    { value: "GWIC", label: "GWIC" },
  ];

  const workSelectOptions = workOptions.map((work) => ({
    value: work,
    label: work,
  }));

  const internalRequestOptions = [
    {
      value: "Sem origem em pedido interno",
      label: "Sem origem em pedido interno",
    },
  ];

  const total = useMemo(() => {
    return formData.items.reduce((sum, item) => {
      const quantity = Number(item.quantity) || 0;
      const unitPrice = Number(item.unitPrice) || 0;

      return sum + quantity * unitPrice;
    }, 0);
  }, [formData.items]);

  const updateField = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const updateItem = (index, field, value) => {
    setFormData((current) => ({
      ...current,
      items: current.items.map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, [field]: value }
          : item
      ),
    }));
  };

  const addItem = () => {
    setFormData((current) => ({
      ...current,
      items: [...current.items, { ...initialItem }],
    }));
  };

  const removeItem = (index) => {
    setFormData((current) => ({
      ...current,
      items: current.items.filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validItems = formData.items.filter(
      (item) =>
        item.description.trim() &&
        Number(item.quantity) > 0 &&
        Number(item.unitPrice) >= 0
    );

    if (validItems.length === 0) return;

    onSave({
      ...formData,
      items: validItems,
      total,
    });

    setFormData({
      ...initialFormData,
      items: [{ ...initialItem }],
    });

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Nova solicitação de aquisição"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-7">
        {/* Dados gerais */}
        <section className="space-y-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Dados da solicitação
            </h3>
            <p className="mt-1 text-xs text-muted">
              Identifique a necessidade e os dados principais da aquisição.
            </p>
          </div>

          <Input
            label="Assunto"
            name="subject"
            placeholder="Indique o assunto da solicitação"
            value={formData.subject}
            onChange={updateField}
            required
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Select
              label="Tipo"
              name="type"
              placeholder="Seleccione"
              options={typeOptions}
              value={formData.type}
              onChange={updateField}
              required
            />

            <Select
              label="Departamento"
              name="department"
              options={departmentOptions}
              value={formData.department}
              onChange={updateField}
              required
            />

            <Input
              label="Data necessário até"
              name="requiredDate"
              type="date"
              value={formData.requiredDate}
              onChange={updateField}
            />

            <Select
              label="Urgência"
              name="urgency"
              options={urgencyOptions}
              value={formData.urgency}
              onChange={updateField}
              required
            />

            <Select
              label="Moeda"
              name="currency"
              options={currencyOptions}
              value={formData.currency}
              onChange={updateField}
              required
            />

            <Select
              label="Centro de custo"
              name="costCenter"
              placeholder="Seleccione"
              options={costCenterOptions}
              value={formData.costCenter}
              onChange={updateField}
              required
            />
          </div>
        </section>

        {/* Fornecedor */}
        <section className="space-y-4 border-t border-gray-100 pt-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Fornecedor sugerido
            </h3>
            <p className="mt-1 text-xs text-muted">
              Opcional no rascunho; pode ficar por definir.
            </p>
          </div>

          <Select
            name="suggestedSupplier"
            placeholder="Seleccione um fornecedor"
            options={supplierOptions}
            value={formData.suggestedSupplier}
            onChange={updateField}
          />

          <div className="rounded-lg border border-blue-100 bg-blue-50/70 p-4">
            <div className="flex items-start gap-3">
              <i className="fas fa-file-upload mt-0.5 text-blue-600" />
              <div>
                <p className="text-xs font-semibold text-blue-900">
                  Proformas e mapa comparativo
                </p>
                <p className="mt-1 text-xs leading-5 text-blue-800">
                  Guarde primeiro o rascunho para anexar as proformas dos
                  fornecedores.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Aprovação e associações */}
        <section className="space-y-4 border-t border-gray-100 pt-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Aprovação e associações
            </h3>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Aprovador final
            </label>
            <Select
              name="finalApprover"
              placeholder="Definir antes de submeter"
              options={[]}
              value={formData.finalApprover}
              onChange={updateField}
            />
            <p className="text-xs leading-5 text-muted">
              O aprovador final deve ser outro utilizador autorizado. O
              solicitante não pode aprovar o próprio pedido.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Select
              label="Cliente (opcional)"
              name="client"
              placeholder="Sem cliente associado"
              options={clientOptions}
              value={formData.client}
              onChange={updateField}
            />

            <Select
              label="Trabalho associado"
              name="work"
              placeholder="Sem associação"
              options={workSelectOptions}
              value={formData.work}
              onChange={updateField}
            />
          </div>

          <Select
            label="Pedido interno de origem"
            name="internalRequest"
            options={internalRequestOptions}
            value={formData.internalRequest}
            onChange={updateField}
          />
        </section>

        {/* Justificação */}
        <section className="space-y-4 border-t border-gray-100 pt-6">
          <h3 className="text-sm font-semibold text-gray-900">
            Finalidade / justificação
          </h3>

          <Textarea
            name="justification"
            placeholder="Explique a finalidade da aquisição e a necessidade que pretende resolver..."
            rows={4}
            value={formData.justification}
            onChange={updateField}
            required
          />
        </section>

        {/* Itens */}
        <section className="space-y-4 border-t border-gray-100 pt-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Itens e estimativa
            </h3>
            <p className="mt-1 text-xs text-muted">
              Registe os artigos ou serviços e os respectivos valores
              estimados.
            </p>
          </div>

          <div className="space-y-4">
            {formData.items.map((item, index) => (
              <div
                key={index}
                className="rounded-lg border border-gray-200 p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-700">
                    Item {index + 1}
                  </span>

                  {formData.items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-red-600 transition-colors hover:text-red-700"
                    >
                      <i className="fas fa-trash-alt" />
                      Remover
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Input
                      label="Descrição"
                      name={`description-${index}`}
                      placeholder="Descrição do artigo ou serviço"
                      value={item.description}
                      onChange={(event) =>
                        updateItem(index, "description", event.target.value)
                      }
                      required
                    />
                  </div>

                  <Input
                    label="Unidade"
                    name={`unit-${index}`}
                    placeholder="Ex.: unidade, serviço..."
                    value={item.unit}
                    onChange={(event) =>
                      updateItem(index, "unit", event.target.value)
                    }
                  />

                  <Input
                    label="Quantidade"
                    name={`quantity-${index}`}
                    type="number"
                    placeholder="1"
                    value={item.quantity}
                    onChange={(event) =>
                      updateItem(index, "quantity", event.target.value)
                    }
                    min="0.001"
                    step="0.001"
                    required
                  />

                  <div className="sm:col-span-2">
                    <Input
                      label="Preço unitário estimado"
                      name={`unitPrice-${index}`}
                      type="number"
                      placeholder="0,00"
                      value={item.unitPrice}
                      onChange={(event) =>
                        updateItem(index, "unitPrice", event.target.value)
                      }
                      min="0"
                      step="0.01"
                      required
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                  <span className="text-xs text-muted">
                    Subtotal estimado
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    {new Intl.NumberFormat("pt-PT", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }).format(
                      (Number(item.quantity) || 0) *
                        (Number(item.unitPrice) || 0)
                    )}{" "}
                    {formData.currency}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={addItem}
          >
            <i className="fas fa-plus mr-2 text-xs" />
            Adicionar item
          </Button>

          <div className="rounded-xl bg-background p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-muted">Estimativa total</p>
                <p className="mt-1 text-xs text-muted">
                  Calculada com base nos itens registados.
                </p>
              </div>

              <p className="text-lg font-semibold text-brand-900">
                {new Intl.NumberFormat("pt-PT", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }).format(total)}{" "}
                {formData.currency}
              </p>
            </div>
          </div>
        </section>

        {/* Informação final */}
        <div className="rounded-lg border border-amber-100 bg-amber-50/70 p-4">
          <div className="flex items-start gap-3">
            <i className="fas fa-info-circle mt-0.5 text-amber-600" />
            <div className="space-y-1">
              <p className="text-xs font-semibold text-amber-900">
                Informação importante
              </p>
              <p className="text-xs leading-5 text-amber-900">
                Quantidades até três casas decimais; preços até duas. Os
                valores não constituem factura fiscal. Pode adicionar
                fotografias e documentos depois de guardar o rascunho.
              </p>
            </div>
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
            <i className="fas fa-save mr-2 text-xs" />
            Guardar rascunho
          </Button>
        </div>
      </form>
    </Modal>
  );
}