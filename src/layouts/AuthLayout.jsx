import { Link, Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <>
      <section className="flex min-h-screen items-center justify-center bg-background px-5 py-10">
        <div className="w-full max-w-md">
          {/* Logótipo */}
          <div className="mb-8 text-center">
            <Link
              to="/"
              className="text-2xl font-bold tracking-tight text-brand-900"
            >
              Hossi360
            </Link>
          </div>

          {/* Conteúdo da página */}
          <Outlet />
        </div>
      </section>
    </>
  );
}
