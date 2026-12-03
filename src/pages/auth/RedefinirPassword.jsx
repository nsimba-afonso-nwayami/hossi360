import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import redefinirPasswordSchema from "../../validations/redefinirPasswordSchema";

export default function RedefinirPassword() {
  const navigate = useNavigate();
  const { token } = useParams();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(redefinirPasswordSchema),
    mode: "onTouched",
    defaultValues: {
      password: "",
      password_confirmation: "",
    },
  });

  // Redefinição assíncrona
  const onSubmit = async (data) => {
    try {
      // Simulação do processamento da nova palavra-passe
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("Token de recuperação:", token);
      console.log("Nova palavra-passe submetida.");

      toast.success("Palavra-passe redefinida com sucesso!");

      navigate("/entrar");
    } catch (error) {
      toast.error("Não foi possível redefinir a palavra-passe.");
    }
  };

  // Erros de validação
  const onInvalid = () => {
    toast.error("Verifique os campos e corrija os erros.");
  };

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
      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        noValidate
        className="space-y-5"
      >
        {/* Nova palavra-passe */}
        <div className="relative">
          <Input
            label="Nova palavra-passe"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Introduza a nova palavra-passe"
            register={register}
            error={errors.password}
            className="pr-12"
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={
              showPassword
                ? "Ocultar palavra-passe"
                : "Mostrar palavra-passe"
            }
            className="absolute right-0 top-9 flex cursor-pointer items-center px-4 py-3 text-gray-500 transition-colors hover:text-brand-700"
          >
            <i
              className={`fas ${
                showPassword ? "fa-eye-slash" : "fa-eye"
              }`}
            />
          </button>
        </div>

        {/* Confirmar palavra-passe */}
        <div className="relative">
          <Input
            label="Confirmar palavra-passe"
            name="password_confirmation"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Repita a nova palavra-passe"
            register={register}
            error={errors.password_confirmation}
            className="pr-12"
          />

          <button
            type="button"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
            aria-label={
              showConfirmPassword
                ? "Ocultar confirmação da palavra-passe"
                : "Mostrar confirmação da palavra-passe"
            }
            className="absolute right-0 top-9 flex cursor-pointer items-center px-4 py-3 text-gray-500 transition-colors hover:text-brand-700"
          >
            <i
              className={`fas ${
                showConfirmPassword ? "fa-eye-slash" : "fa-eye"
              }`}
            />
          </button>
        </div>

        <div className="pt-2">
          <Button
            type="submit"
            fullWidth
            size="md"
            isLoading={isSubmitting}
          >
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
