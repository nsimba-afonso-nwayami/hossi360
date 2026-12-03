import { Link } from "react-router-dom";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

export default function VerificarEmail() {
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
      <form className="space-y-5">
        <Input
          label="Código de verificação"
          name="code"
          type="text"
          placeholder="Introduza o código recebido"
        />

        <div className="pt-2">
          <Button type="submit" fullWidth size="md">
            Verificar e-mail
          </Button>
        </div>
      </form>

      {/* Reenviar código */}
      <p className="mt-7 text-center text-sm text-muted">
        Não recebeu o código?{" "}
        <button
          type="button"
          className="font-semibold text-brand-700 transition-colors hover:text-brand-900"
        >
          Reenviar código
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
