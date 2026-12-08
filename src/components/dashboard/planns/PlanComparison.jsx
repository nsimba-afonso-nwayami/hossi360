export default function PlanCard({ plan }) {
  return (
    <article
      className={`relative flex h-full flex-col rounded-xl border bg-white p-5 sm:p-6 ${
        plan.highlight
          ? "border-brand-700 shadow-md"
          : "border-gray-200"
      }`}
    >
      {plan.highlight && (
        <span className="absolute right-5 top-5 rounded-full bg-brand-900 px-3 py-1 text-[10px] font-semibold text-white">
          Mais completo
        </span>
      )}

      <div className="min-h-[58px] pr-24">
        <h3 className="text-lg font-semibold text-gray-900">
          {plan.name}
        </h3>

        {plan.description && (
          <p className="mt-1 text-xs text-muted">{plan.description}</p>
        )}
      </div>

      <div className="mt-5 min-h-[92px]">
        {plan.originalPrice && (
          <p className="text-sm text-muted line-through">
            {plan.originalPrice}
          </p>
        )}

        {plan.price ? (
          <>
            {plan.promotion && (
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-brand-700">
                Promocional
              </p>
            )}

            <div className="flex flex-wrap items-baseline gap-1">
              <span className="text-2xl font-semibold tracking-tight text-brand-900 sm:text-3xl">
                {plan.price}
              </span>

              {plan.period && (
                <span className="text-xs text-muted">{plan.period}</span>
              )}
            </div>

            {plan.priceDescription && (
              <p className="mt-1 text-xs text-muted">
                {plan.priceDescription}
              </p>
            )}
          </>
        ) : (
          <>
            <p className="text-xl font-semibold text-brand-900">
              {plan.freeLabel}
            </p>
            <p className="mt-1 text-xs text-muted">
              {plan.freeDescription}
            </p>
          </>
        )}
      </div>

      <div className="mt-5 rounded-lg bg-background p-3">
        <p className="text-sm font-semibold text-gray-800">
          {plan.users} utilizadores
        </p>
        <p className="mt-1 text-xs text-muted">{plan.storage}</p>
      </div>

      <div className="mt-6 flex-1">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Funcionalidades
        </h4>

        <ul className="mt-3 space-y-2.5">
          {plan.features.map((feature) => (
            <li key={feature.name} className="flex items-start gap-2.5">
              <i
                className={`fas fa-check mt-1 text-[10px] ${
                  feature.planned ? "text-amber-500" : "text-green-600"
                }`}
              />

              <span className="text-xs leading-5 text-gray-700">
                {feature.name}

                {feature.planned && (
                  <span className="ml-1.5 rounded bg-amber-50 px-1.5 py-0.5 text-[9px] font-medium text-amber-700">
                    Previsto
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 border-t border-gray-100 pt-5">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Apoio incluído
        </h4>

        <ul className="mt-3 space-y-2.5">
          {plan.support.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <i className="fas fa-check mt-1 text-[10px] text-brand-700" />
              <span className="text-xs leading-5 text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}