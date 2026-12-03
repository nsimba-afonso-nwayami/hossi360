import { Link } from "react-router-dom";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

export default function RecuperarPassword() {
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
      <form className="space-y-5">
        <Input
          label="E-mail"
          name="email"
          type="email"
          placeholder="exemplo@email.com"
        />

        <div className="pt-2">
          <Button type="submit" fullWidth size="md">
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
