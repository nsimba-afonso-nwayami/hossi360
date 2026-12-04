import { useState } from "react";

import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import Select from "../../ui/Select";
import Textarea from "../../ui/Textarea";

const responsibleOptions = [
  { value: "nsimba-afonso", label: "Nsimba Afonso" },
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

const currencyOptions = [
  { value: "AOA", label: "AOA — Kwanza" },
  { value: "EUR", label: "EUR — Euro" },
  { value: "USD", label: "USD — Dólar americano" },
];

const teamMembers = [
  { id: "dionisio-francisco", name: "Dionísio Francisco" },
  { id: "jeny-jose", name: "Jeny José" },
  { id: "edson-manuel", name: "Edson Manuel" },
  { id: "nsimba-afonso", name: "Nsimba Afonso" },
];

export default function NewProjectModal({ isOpen, onClose }) {
  const [selectedTeam, setSelectedTeam] = useState([]);

  const allSelected = selectedTeam.length === teamMembers.length;

  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelectedTeam(teamMembers.map((member) => member.id));
    } else {
      setSelectedTeam([]);
    }
  };

  const handleTeamChange = (memberId) => {
    setSelectedTeam((current) =>
      current.includes(memberId)
        ? current.filter((id) => id !== memberId)
        : [...current, memberId]
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Aguardar integração com o backend para cadastrar o projecto.
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Novo projecto"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Dados do projecto */}
        <section>
          <h3 className="mb-4 text-sm font-semibold text-brand-900">
            Dados do projecto
          </h3>

          <div className="space-y-4">
            <Input
              label="Nome do projecto"
              name="nome"
              placeholder="Introduza o nome do projecto"
              required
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

              <Input
                label="Data de início"
                name="inicio"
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
                  label="Referência contratual (opcional)"
                  name="referenciaContratual"
                  placeholder="Introduza a referência contratual"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Orçamento */}
        <section>
          <h3 className="mb-4 border-t border-gray-100 pt-5 text-sm font-semibold text-brand-900">
            Orçamento
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Valor do orçamento"
              name="orcamento"
              type="number"
              min="0"
              step="0.01"
              placeholder="Ex.: 500000"
            />

            <Select
              label="Moeda"
              name="moeda"
              options={currencyOptions}
              defaultValue="AOA"
            />
          </div>
        </section>

        {/* Objectivo */}
        <section>
          <h3 className="mb-4 border-t border-gray-100 pt-5 text-sm font-semibold text-brand-900">
            Objectivo
          </h3>

          <Textarea
            label="Objectivo do projecto"
            name="objectivo"
            placeholder="Descreva o principal objectivo do projecto"
            rows={4}
            required
          />
        </section>

        {/* Equipa */}
        <section>
          <div className="mb-4 flex flex-col gap-2 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-sm font-semibold text-brand-900">
                Equipa do projecto
              </h3>

              <p className="mt-1 text-xs text-muted">
                Seleccione os membros que farão parte do projecto.
              </p>
            </div>

            <span className="text-xs font-medium text-brand-700">
              {selectedTeam.length} de {teamMembers.length} seleccionados
            </span>
          </div>

          <label className="mb-3 flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 px-4 py-3 transition-colors hover:bg-background">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={handleSelectAll}
              className="h-4 w-4 cursor-pointer rounded border-gray-300 accent-brand-900"
            />

            <span className="text-sm font-medium text-gray-700">
              Seleccionar todos
            </span>
          </label>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {teamMembers.map((member) => {
              const isSelected = selectedTeam.includes(member.id);

              return (
                <label
                  key={member.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 transition-colors ${
                    isSelected
                      ? "border-brand-500 bg-brand-900/[0.04]"
                      : "border-gray-200 hover:bg-background"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleTeamChange(member.id)}
                    className="h-4 w-4 cursor-pointer rounded border-gray-300 accent-brand-900"
                  />

                  <span className="text-sm text-gray-700">
                    {member.name}
                  </span>
                </label>
              );
            })}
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
            <i className="fas fa-plus mr-2 text-xs" />
            Criar projecto
          </Button>
        </div>
      </form>
    </Modal>
  );
}