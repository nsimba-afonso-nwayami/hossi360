const tabs = [
  { id: "ordens", label: "Ordens", icon: "fas fa-clipboard-list" },
  { id: "clientes", label: "Clientes", icon: "fas fa-users" },
  { id: "equipamentos", label: "Equipamentos", icon: "fas fa-laptop" },
];

export default function ServiceOrderTabs({
  activeTab,
  onChange,
  counts = {},
}) {
  return (
    <div className="flex gap-2 overflow-x-auto border-b border-gray-200">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={`inline-flex shrink-0 items-center cursor-pointer gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === tab.id
              ? "border-brand-700 text-brand-900"
              : "border-transparent text-muted hover:text-brand-900"
          }`}
        >
          <i className={`${tab.icon} text-sm`} />
          {tab.label}

          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
              activeTab === tab.id
                ? "bg-brand-900/10 text-brand-900"
                : "bg-gray-100 text-gray-500"
            }`}
          >
            {counts[tab.id] ?? 0}
          </span>
        </button>
      ))}
    </div>
  );
}