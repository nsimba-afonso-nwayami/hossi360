import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../components/ui/Button";

export default function RedefinirPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <>
      <title>Redefinir palavra-passe | Hossi360</title>

      {/* Cabeçalho */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold text-brand-900 sm:text-3xl">
          Redefinir palavra-passe
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted">
          Defina uma nova palavra-passe para recuperar o acesso à sua conta.
        </p>
      </div>

      {/* Formulário */}
      <form className="space-y-5">
        {/* Nova palavra-passe */}
        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Nova palavra-passe
          </label>

          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Introduza a nova palavra-passe"
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 pr-12 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
              className="absolute cursor-pointer inset-y-0 right-0 flex items-center px-4 text-gray-500 transition-colors hover:text-brand-700"
            >
              <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"}`} />
            </button>
          </div>
        </div>

        {/* Confirmar palavra-passe */}
        <div>
          <label
            htmlFor="password_confirmation"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Confirmar palavra-passe
          </label>

          <div className="relative">
            <input
              id="password_confirmation"
              name="password_confirmation"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Repita a nova palavra-passe"
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 pr-12 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/15"
            />

            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword
                  ? "Ocultar confirmação da palavra-passe"
                  : "Mostrar confirmação da palavra-passe"
              }
              className="absolute cursor-pointer inset-y-0 right-0 flex items-center px-4 text-gray-500 transition-colors hover:text-brand-700"
            >
              <i
                className={`fas ${
                  showConfirmPassword ? "fa-eye-slash" : "fa-eye"
                }`}
              />
            </button>
          </div>
        </div>

        <div className="pt-2">
          <Button type="submit" fullWidth size="md">
            Redefinir palavra-passe
          </Button>
        </div>
      </form>

      {/* Regresso */}
      <div className="mt-7 text-center">
        <Link
          to="/entrar"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-700 transition-colors hover:text-brand-900"
        >
          <i className="fas fa-arrow-left text-xs" />
          Voltar ao login
        </Link>
      </div>
    </>
  );
}
