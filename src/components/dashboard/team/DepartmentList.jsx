export default function DepartmentList({ departments }) {
  return (
    <section>
      <div className="mb-4">
        <h2 className="text-base font-semibold text-gray-900">
          Departamentos
        </h2>
        <p className="mt-1 text-xs text-muted">
          {departments.length} departamentos registados
        </p>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Pesquisar departamentos..."
          aria-label="Pesquisar departamentos"
          className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition-colors placeholder:text-gray-400 focus:border-brand-700 sm:max-w-sm"
          onChange={(event) => {
            // A pesquisa é controlada pela página.
          }}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {departments.map((department) => (
          <div
            key={department.name}
            className="rounded-xl border border-gray-200 bg-white p-5 transition-all duration-200 hover:border-brand-500/40 hover:shadow-md"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-900/10 text-brand-900">
                <i className="fas fa-building text-lg" />
              </div>

              <span className="rounded-full bg-background px-3 py-1 text-xs font-medium text-muted">
                {department.people} pessoas
              </span>
            </div>

            <h3 className="mt-5 text-sm font-semibold text-gray-900">
              {department.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}