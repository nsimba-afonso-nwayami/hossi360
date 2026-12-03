import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import verificarEmailSchema from "../../validations/verificarEmailSchema";

export default function VerificarEmail() {
  const navigate = useNavigate();
  const [isResending, setIsResending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(verificarEmailSchema),
    mode: "onTouched",
    defaultValues: {
      code: "",
    },
  });

  // Verificação assíncrona
  const onSubmit = async (data) => {
    try {
      // Simulação da verificação do código
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("Código de verificação:", data.code);

      toast.success("E-mail verificado com sucesso!");

      navigate("/entrar");
    } catch (error) {
      toast.error("Não foi possível verificar o e-mail.");
    }
  };

  // Erros de validação
  const onInvalid = () => {
    toast.error("Verifique o código e tente novamente.");
  };

  // Reenviar código
  const handleResendCode = async () => {
    if (isResending) return;

    try {
      setIsResending(true);

      // Simulação do reenvio
      await new Promise((resolve) => setTimeout(resolve, 2000));

      toast.success("Código reenviado com sucesso!");
    } catch (error) {
      toast.error("Não foi possível reenviar o código.");
    } finally {
      setIsResending(false);
    }
  };

  return (
    <>
      <title>Verificar e-mail | Hossi360</title>

      {/* Cabeçalho */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold text-brand-900 sm:text-3xl">
          Verificar o seu e-mail
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted">
          Enviámos um código de verificação para o seu endereço de e-mail.
          Introduza o código abaixo para confirmar a sua conta.
        </p>
      </div>

      {/* Formulário */}
      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        noValidate
        className="space-y-5"
      >
        <Input
          label="Código de verificação"
          name="code"
          type="text"
          placeholder="Introduza o código recebido"
          register={register}
          error={errors.code}
          maxLength={6}
          inputMode="numeric"
        />

        <div className="pt-2">
          <Button
            type="submit"
            fullWidth
            size="md"
            isLoading={isSubmitting}
          >
            Verificar e-mail
          </Button>
        </div>
      </form>

      {/* Reenviar código */}
      <p className="mt-7 text-center text-sm text-muted">
        Não recebeu o código?{" "}
        <button
          type="button"
          onClick={handleResendCode}
          disabled={isResending}
          className="font-semibold text-brand-700 transition-colors hover:text-brand-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isResending ? "A reenviar..." : "Reenviar código"}
        </button>
      </p>

      {/* Regresso */}
      <div className="mt-6 text-center">
        <Link
          to="/entrar"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-brand-900"
        >
          <i className="fas fa-arrow-left text-xs" />
          Voltar ao login
        </Link>
      </div>
    </>
  );
}
