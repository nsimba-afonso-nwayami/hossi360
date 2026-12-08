import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Input from "../../ui/Input";

export default function ActivateMfaModal({ isOpen, onClose }) {
  const handleSubmit = (event) => {
    event.preventDefault();

    // A activação efectiva será integrada com o backend.
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Activar MFA"
      size="md"
    >
      <div>
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-brand-900/10 text-brand-900">
          <i className="fas fa-shield-halved text-xl" />
        </div>

        <p className="text-sm leading-6 text-muted">
          Instale uma aplicação de autenticação no telefone. A activação
          exige um código válido e termina as outras sessões.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <Input
            label="Palavra-passe actual"
            name="currentPassword"
            type="password"
            placeholder="Introduza a sua palavra-passe"
            required
          />

          <Input
            label="Código da aplicação de autenticação"
            name="authenticatorCode"
            type="text"
            placeholder="Introduza o código de 6 dígitos"
            required
            maxLength={6}
            inputMode="numeric"
          />

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={onClose}
            >
              Cancelar
            </Button>

            <Button type="submit" variant="primary" size="md">
              Activar MFA
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
