export default function SettingsSection({
  icon,
  title,
  description,
  children,
}) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-900/10 text-brand-900">
          <i className={`${icon} text-lg`} />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-base font-semibold text-gray-900">
            {title}
          </h2>

          {description && (
            <p className="mt-2 text-sm leading-6 text-muted">
              {description}
            </p>
          )}

          <div className="mt-5">{children}</div>
        </div>
      </div>
    </section>
  );
}
