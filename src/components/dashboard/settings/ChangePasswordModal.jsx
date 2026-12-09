import { useState } from "react";

import Modal from "../../ui/Modal";
import Button from "../../ui/Button";
import Input from "../../ui/Input";

export default function ChangePasswordModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.newPassword.length < 8) {
      setError("A nova palavra-passe deve ter pelo menos 8 caracteres.");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError("A confirmação da palavra-passe não corresponde.");
      return;
    }

    // Integrar a alteração da palavra-passe com o backend.
  };

  const handleClose = () => {
    setFormData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });

    setError("");
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Alterar palavra-passe"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Palavra-passe actual"
          name="currentPassword"
          type="password"
          placeholder="Introduza a palavra-passe actual"
          value={formData.currentPassword}
          onChange={handleChange}
          required
        />

        <Input
          label="Nova palavra-passe"
          name="newPassword"
          type="password"
          placeholder="Introduza a nova palavra-passe"
          value={formData.newPassword}
          onChange={handleChange}
          minLength={8}
          required
        />

        <Input
          label="Confirmar palavra-passe"
          name="confirmPassword"
          type="password"
          placeholder="Confirme a nova palavra-passe"
          value={formData.confirmPassword}
          onChange={handleChange}
          minLength={8}
          required
        />

        <p className="text-xs leading-5 text-muted">
          Mínimo de 8 caracteres. As outras sessões serão terminadas.
        </p>

        {error && (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={handleClose}
          >
            Cancelar
          </Button>

          <Button type="submit" variant="primary" size="md">
            Alterar palavra-passe
          </Button>
        </div>
      </form>
    </Modal>
  );
}
