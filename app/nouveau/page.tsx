import { TEMPLATE_INFO } from '@/lib/templates';

export default function NouveauProtocole() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#1e3a5f] mb-1">Choisir un type de protocole</h1>
        <p className="text-gray-500 text-sm">Sélectionnez un modèle pour commencer avec des sections préremplies.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {TEMPLATE_INFO.map((tmpl) => (
          <a
            key={tmpl.id}
            href={`/protocole/nouveau?template=${tmpl.id}`}
            className={`block border-2 rounded-2xl p-6 hover:shadow-lg transition-all ${tmpl.color} hover:scale-[1.01]`}
          >
            <div className="text-4xl mb-3">{tmpl.icon}</div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">{tmpl.label}</h2>
            <p className="text-sm text-gray-600">{tmpl.description}</p>
            <div className="mt-4 text-sm font-medium text-[#1e3a5f] flex items-center gap-1">
              Commencer <span>→</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
