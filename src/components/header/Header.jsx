import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { label: "Início", to: "/", type: "link" },
    { label: "Como funciona", to: "/#como-funciona", type: "hash" },
    { label: "Funcionalidades", to: "/#funcionalidades", type: "hash" },
    { label: "Planos", to: "/#planos", type: "hash" },
    { label: "Perguntas frequentes", to: "/#perguntasfrequentes", type: "hash" },
    { label: "Contactos", to: "/#contatos", type: "hash" },
  ];

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-gray-100 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logótipo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="text-2xl font-bold tracking-tight text-brand-900"
        >
          Hossi360
        </Link>

        {/* Navegação */}
        <nav
          className={`absolute left-0 top-full w-full overflow-hidden border-b border-gray-100 bg-white px-5 transition-[max-height,opacity,transform] duration-500 ease-in-out lg:visible lg:static lg:max-h-none lg:w-auto lg:translate-y-0 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:opacity-100 ${
            menuOpen
              ? "visible max-h-96 translate-y-0 opacity-100"
              : "invisible max-h-0 -translate-y-2 opacity-0 lg:visible"
          }`}
        >
          <div className="flex flex-col gap-1 py-4 lg:flex-row lg:items-center lg:gap-7 lg:py-0">
            {navLinks.map((item) => (
              item.type === "hash" ? (
                <HashLink
                  key={item.label}
                  to={item.to}
                  onClick={closeMenu}
                  smooth
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 hover:bg-background hover:text-brand-700 lg:px-0 lg:hover:bg-transparent ${
                    location.hash === item.to.split("#")[1]
                      ? "text-brand-900"
                      : "text-muted"
                  }`}
                >
                  {item.label}
                </HashLink>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={closeMenu}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 hover:bg-background hover:text-brand-700 lg:px-0 lg:hover:bg-transparent ${
                    location.pathname === item.to
                      ? "text-brand-900"
                      : "text-muted"
                  }`}
                >
                  {item.label}
                </Link>
              )
            ))}
          </div>
        </nav>

        {/* Autenticação e menu mobile */}
        <div className="flex items-center gap-4 sm:gap-5">
          <Link
            to="/entrar"
            onClick={closeMenu}
            className="flex items-center gap-2 text-sm font-semibold text-brand-900 transition-colors duration-300 hover:text-brand-500"
          >
            <i className="fas fa-sign-in-alt"></i>
            <span>Entrar</span>
          </Link>

          <Link
            to="/cadastrar"
            onClick={closeMenu}
            className="hidden items-center gap-2 text-sm font-semibold text-brand-900 transition-colors duration-300 hover:text-brand-500 sm:flex"
          >
            <i className="fas fa-user-plus"></i>
            <span>Cadastrar</span>
          </Link>

          {/* Menu mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-brand-900 transition-colors duration-300 hover:bg-background lg:hidden"
          >
            <i
              className={`fas ${
                menuOpen ? "fa-times" : "fa-bars"
              } text-xl transition-transform duration-300`}
            ></i>
          </button>
        </div>

      </div>
    </header>
  );
}
