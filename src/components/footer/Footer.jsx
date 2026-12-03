import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

export default function Footer() {
  const navigationLinks = [
    { label: "Início", to: "/" },
    { label: "Como funciona", to: "/#como-funciona" },
    { label: "Funcionalidades", to: "/#funcionalidades" },
    { label: "Planos", to: "/#planos" },
    { label: "Perguntas frequentes", to: "/#perguntasfrequentes" },
    { label: "Contactos", to: "/#contatos" },
  ];

  const featureLinks = [
    "Gestão de atividades",
    "Gestão de tarefas",
    "Acompanhamento de equipas",
    "Relatórios e desempenho",
  ];

  return (
    <footer className="bg-brand-900 text-white">

      {/* Conteúdo principal */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:px-8">

        {/* Identidade */}
        <div>
          <Link
            to="/"
            className="inline-block text-3xl font-bold tracking-tight text-white transition-colors hover:text-brand-500"
          >
            Hossi360
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-white/70">
            Uma plataforma inteligente para organizar atividades,
            acompanhar tarefas e gerir equipas de forma simples e eficiente.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition-all duration-300 hover:bg-brand-500"
            >
              <i className="fab fa-facebook-f"></i>
            </a>

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition-all duration-300 hover:bg-brand-500"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition-all duration-300 hover:bg-brand-500"
            >
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>

        {/* Navegação */}
        <div>
          <h3 className="mb-6 text-base font-semibold">
            Explorar
          </h3>

          <div className="flex flex-col gap-4">
            {navigationLinks.map((item) => (
              item.to.includes("#") ? (
                <HashLink
                  key={item.label}
                  to={item.to}
                  smooth
                  className="text-sm text-white/70 transition-colors duration-300 hover:text-white"
                >
                  {item.label}
                </HashLink>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  className="text-sm text-white/70 transition-colors duration-300 hover:text-white"
                >
                  {item.label}
                </Link>
              )
            ))}
          </div>
        </div>

        {/* Funcionalidades */}
        <div>
          <h3 className="mb-6 text-base font-semibold">
            Funcionalidades
          </h3>

          <div className="flex flex-col gap-4">
            {featureLinks.map((item) => (
              <HashLink
                key={item}
                to="/#funcionalidades"
                smooth
                className="text-sm text-white/70 transition-colors duration-300 hover:text-white"
              >
                {item}
              </HashLink>
            ))}
          </div>
        </div>

        {/* Contactos */}
        <div>
          <h3 className="mb-6 text-base font-semibold">
            Contactos
          </h3>

          <div className="flex flex-col gap-5">
            <div className="flex items-start gap-3 text-sm text-white/70">
              <i className="fas fa-envelope mt-1 text-brand-500"></i>
              <span>contacto@hossi360.com</span>
            </div>

            <div className="flex items-start gap-3 text-sm text-white/70">
              <i className="fas fa-phone mt-1 text-brand-500"></i>
              <span>+244 923456789</span>
            </div>

            <div className="flex items-start gap-3 text-sm text-white/70">
              <i className="fas fa-map-marker-alt mt-1 text-brand-500"></i>
              <span>Angola</span>
            </div>
          </div>

          <Link
            to="/cadastrar"
            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors duration-300 hover:text-brand-500"
          >
            Começar agora
            <i className="fas fa-arrow-right text-xs"></i>
          </Link>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-6 text-center sm:flex-row sm:text-left lg:px-8">

          <p className="text-xs text-white/60">
            &copy; {new Date().getFullYear()} Hossi360. Todos os direitos reservados.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link
              to="/privacidade"
              className="text-xs text-white/60 transition-colors hover:text-white"
            >
              Política de Privacidade
            </Link>

            <Link
              to="/termos"
              className="text-xs text-white/60 transition-colors hover:text-white"
            >
              Termos de Utilização
            </Link>
          </div>

        </div>
      </div>

    </footer>
  );
}
