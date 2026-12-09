import { useState } from "react";

import Modal from "../../ui/Modal";
import Button from "../../ui/Button";

const initialPreferences = {
  microphone: false,
  camera: false,
  turnOnly: false,
};

export default function MeetingSettingsModal({ isOpen, onClose }) {
  const [preferences, setPreferences] = useState(initialPreferences);

  const handleChange = (event) => {
    const { name, checked } = event.target;

    setPreferences((current) => ({
      ...current,
      [name]: checked,
    }));
  };

  const handleTurnCheck = () => {
    // Integrar a verificação da ligação TURN com o serviço de reuniões.
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Guardar as preferências no backend.
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Definições da reunião"
      size="md"
    >
      <form onSubmit={handleSubmit}>
        <div className="rounded-lg border border-green-200 bg-green-50 p-4">
          <div className="flex items-start gap-3">
            <i className="fas fa-server mt-0.5 text-sm text-green-700" />

            <div>
              <p className="text-sm font-medium text-green-800">
                Servidor de retransmissão configurado
              </p>

              <p className="mt-1 text-xs leading-5 text-green-700">
                Servidor de retransmissão configurado e guardado no alojamento.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <span className="text-sm font-medium text-gray-800">
                Microfone ao entrar
              </span>
              <p className="mt-1 text-xs text-muted">
                Activar o microfone automaticamente ao entrar.
              </p>
            </div>

            <input
              type="checkbox"
              name="microphone"
              checked={preferences.microphone}
              onChange={handleChange}
              className="h-4 w-4 shrink-0 cursor-pointer accent-brand-900"
            />
          </label>

          <div className="border-t border-gray-100" />

          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <span className="text-sm font-medium text-gray-800">
                Câmara ao entrar
              </span>
              <p className="mt-1 text-xs text-muted">
                Activar a câmara automaticamente ao entrar.
              </p>
            </div>

            <input
              type="checkbox"
              name="camera"
              checked={preferences.camera}
              onChange={handleChange}
              className="h-4 w-4 shrink-0 cursor-pointer accent-brand-900"
            />
          </label>

          <div className="border-t border-gray-100" />

          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <span className="text-sm font-medium text-gray-800">
                Ligação apenas por TURN
              </span>
              <p className="mt-1 text-xs text-muted">
                Utilizar exclusivamente o servidor de retransmissão.
              </p>
            </div>

            <input
              type="checkbox"
              name="turnOnly"
              checked={preferences.turnOnly}
              onChange={handleChange}
              className="h-4 w-4 shrink-0 cursor-pointer accent-brand-900"
            />
          </label>
        </div>

        <p className="mt-5 text-xs leading-5 text-muted">
          As preferências aplicam-se à próxima entrada. As credenciais do
          servidor são mantidas em segurança.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={handleTurnCheck}
          >
            <i className="fas fa-signal mr-2 text-xs" />
            Verificar ligação TURN
          </Button>

          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={onClose}
            >
              Cancelar
            </Button>

            <Button type="submit" variant="primary" size="md">
              Guardar
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
