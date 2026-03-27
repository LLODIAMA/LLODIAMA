'use client';
import { Protocol } from '@/lib/types';

interface Props {
  data: Protocol['bibliographie'];
  onChange: (data: Protocol['bibliographie']) => void;
}

const inputClass = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all";

export default function Step11_Bibliographie({ data, onChange }: Props) {
  function update(index: number, value: string) {
    const updated = [...data.references];
    updated[index] = value;
    onChange({ references: updated });
  }

  function add() {
    onChange({ references: [...data.references, ''] });
  }

  function remove(index: number) {
    onChange({ references: data.references.filter((_, i) => i !== index) });
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[#1e3a5f]">Bibliographie</h2>
      <p className="text-sm text-gray-500">
        Listez les références bibliographiques citées dans votre protocole. Utilisez un format de citation standardisé
        (Vancouver, APA, Harvard, etc.).
      </p>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-800">
        <strong>Format Vancouver (recommandé) :</strong> Auteur(s). Titre. Revue. Année;Volume(Numéro):Pages. DOI.
        <br/>
        <em>Ex : Dupont A, Martin B. Impact du traitement X sur Y. Rev Med Fr. 2023;45(2):123-130. doi:10.1234/rmf.2023.001</em>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-gray-700">
            Références ({data.references.filter(r => r.trim()).length} référence{data.references.filter(r => r.trim()).length !== 1 ? 's' : ''})
          </label>
          <button onClick={add} className="text-xs bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-1.5 rounded-lg font-medium transition-colors">
            + Ajouter une référence
          </button>
        </div>

        <div className="space-y-2">
          {data.references.map((ref, i) => (
            <div key={i} className="flex gap-2 items-start">
              <span className="mt-2.5 text-xs font-semibold text-gray-400 w-6 text-right flex-shrink-0">{i + 1}.</span>
              <input
                type="text"
                value={ref}
                onChange={(e) => update(i, e.target.value)}
                placeholder="Auteur(s). Titre. Revue. Année;Volume:Pages. DOI..."
                className={inputClass}
              />
              {data.references.length > 1 && (
                <button onClick={() => remove(i)} className="mt-2 text-gray-300 hover:text-red-400 transition-colors text-lg">×</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
