import { useState } from "react";

import Button from "../ui/Button";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";

export default function Contatos() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    assunto: "",
    mensagem: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setIsLoading(true);

    // Simulação temporária até à integração com o backend.
    setTimeout(() => {
      console.log("Dados do formulário:", formData);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <section
      id="contactos"
      className="bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Cabeçalho da secção */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">
            Estamos disponíveis para ajudar
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted">
            Tem alguma dúvida ou pretende saber mais sobre o Hossi360?
            Entre em contacto connosco. Teremos todo o gosto em ajudar.
          </p>
        </div>

        {/* Imagem e formulário */}
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Imagem */}
          <div className="group relative min-h-[400px] overflow-hidden rounded-lg">
            <img
              src="/img/contatos.png"
              alt="Entre em contacto com a equipa Hossi360"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-brand-900/40" />

            <div className="relative z-10 flex h-full min-h-[400px] flex-col justify-end p-8 sm:p-10">
              <h3 className="max-w-md text-2xl font-bold leading-tight text-white sm:text-3xl">
                Vamos encontrar a melhor solução para a sua organização.
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-white/85">
                A nossa equipa está disponível para esclarecer dúvidas
                e fornecer informações sobre a plataforma.
              </p>
            </div>
          </div>

          {/* Formulário */}
          <div className="py-2 lg:py-4">

            {/* Título e texto centralizados */}
            <div className="mb-8 text-center">
              <h3 className="text-2xl font-bold text-brand-900">
                Envie-nos uma mensagem
              </h3>

              <p className="mt-2 text-sm leading-6 text-muted">
                Preencha os campos abaixo e entre em contacto connosco.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <Input
                label="Nome completo"
                name="nome"
                placeholder="Introduza o seu nome"
                autoComplete="name"
                value={formData.nome}
                onChange={handleChange}
                required
              />

              <Input
                label="Endereço de e-mail"
                name="email"
                type="email"
                placeholder="exemplo@email.com"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <Input
                label="Assunto"
                name="assunto"
                placeholder="Qual é o motivo do contacto?"
                value={formData.assunto}
                onChange={handleChange}
                required
              />

              <Textarea
                label="Mensagem"
                name="mensagem"
                placeholder="Escreva a sua mensagem..."
                rows={5}
                value={formData.mensagem}
                onChange={handleChange}
                required
              />

              {/* Botão */}
              <Button
                type="submit"
                fullWidth
                size="lg"
                isLoading={isLoading}
                disabled={isLoading}
              >
                Enviar mensagem
              </Button>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
