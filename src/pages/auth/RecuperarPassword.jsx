import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import toast from "react-hot-toast";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import recuperarPasswordSchema from "../../validations/recuperarPasswordSchema";

export default function RecuperarPassword() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(recuperarPasswordSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
    },
  });

  // Envio assíncrono do pedido de recuperação
  const onSubmit = async (data) => {
    try {
      // Simulação do envio do link de recuperação
      await new Promise((resolve) => setTimeout(resolve, 2000));

      console.log("E-mail para recuperação:", data.email);

      toast.success("Pedido de recuperação realizado com sucesso!");

      navigate("/redefinir-password/");
    } catch (error) {
      toast.error("Não foi possível enviar o link de recuperação.");
    }
  };

  // Erros de validação
  const onInvalid = () => {
    toast.error("Verifique o endereço de e-mail e tente novamente.");
  };

  return (
    <>
      <title>Recuperar palavra-passe | Hossi360</title>

      {/* Cabeçalho */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-semibold text-brand-900 sm:text-3xl">
          Recuperar palavra-passe
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted">
          Introduza o seu e-mail para receber as instruções de recuperação
          da sua palavra-passe.
        </p>
      </div>

      {/* Formulário */}
      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        noValidate
        className="space-y-5"
      >
        <Input
          label="E-mail"
          name="email"
          type="email"
          placeholder="exemplo@email.com"
          register={register}
          error={errors.email}
        />

        <div className="pt-2">
          <Button
            type="submit"
            fullWidth
            size="md"
            isLoading={isSubmitting}
          >
            Enviar link de recuperação
          </Button>
        </div>
      </form>

      {/* Regresso ao login */}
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
