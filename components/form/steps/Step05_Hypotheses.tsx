'use client';
import { Protocol } from '@/lib/types';

interface Props {
  data: Protocol['hypotheses'];
  onChange: (data: Protocol['hypotheses']) => void;
}

const inputClass = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all";

export default function Step05_Hypotheses({ data, onChange }: Props) {
  function update(index: number, value: string) {
    const updated = [...data.hypotheses];
    updated[index] = value;
    onChange({ hypotheses: updated });
  }

  function add() {
    onChange({ hypotheses: [...data.hypotheses, ''] });
  }

  function remove(index: number) {
    onChange({ hypotheses: data.hypotheses.filter((_, i) => i !== index) });
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[#1e3a5f]">Hypothèses de recherche</h2>
      <p className="text-sm text-gray-500">
        Formulez vos hypothèses de manière claire et testable. Incluez généralement une hypothèse nulle (H0) et une
        hypothèse alternative (H1) pour les études quantitatives.
      </p>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-800">
        <strong>Conseil :</strong> Une hypothèse est une réponse provisoire à votre question de recherche, formulée de façon
        précise et vérifiable. Ex : &quot;Il existe une différence significative entre [groupe A] et [groupe B] concernant [variable]&quot;.
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-gray-700">Hypothèses</label>
          <button
            onClick={add}
            className="text-xs bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-1.5 rounded-lg font-medium transition-colors"
          >
            + Ajouter une hypothèse
          </button>
        </div>

        <div className="space-y-3">
          {data.hypotheses.map((hyp, i) => (
            <div key={i} className="flex gap-2 items-start">
              <div className="mt-2 flex-shrink-0">
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                  H{i}
                </span>
              </div>
              <input
                type="text"
                value={hyp}
                onChange={(e) => update(i, e.target.value)}
                placeholder={i === 0 ? 'H0 (hypothèse nulle) : ...' : `H${i} : ...`}
                className={inputClass}
              />
              {data.hypotheses.length > 1 && (
                <button onClick={() => remove(i)} className="mt-2 text-gray-300 hover:text-red-400 transition-colors text-lg">×</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
