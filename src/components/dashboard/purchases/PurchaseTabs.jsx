const tabs = [
  { id: "nsad", label: "NSAD", icon: "fas fa-file-invoice" },
  { id: "suppliers", label: "Fornecedores", icon: "fas fa-truck" },
  { id: "cost-centers", label: "Centros de custo", icon: "fas fa-building" },
];

export default function PurchaseTabs({ activeTab, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 border-b border-gray-200">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={`flex cursor-pointer items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === tab.id
              ? "border-brand-900 text-brand-900"
              : "border-transparent text-muted hover:text-gray-800"
          }`}
        >
          <i className={`${tab.icon} text-xs`} />
          {tab.label}
        </button>
      ))}
    </div>
  );
}