'use client';
import { Protocol } from '@/lib/types';

interface Props {
  data: Protocol['objectifs'];
  onChange: (data: Protocol['objectifs']) => void;
}

const inputClass = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all";
const textareaClass = inputClass + " resize-none";

export default function Step04_Objectifs({ data, onChange }: Props) {
  function updateSpecifique(index: number, value: string) {
    const updated = [...data.specifiques];
    updated[index] = value;
    onChange({ ...data, specifiques: updated });
  }

  function addSpecifique() {
    onChange({ ...data, specifiques: [...data.specifiques, ''] });
  }

  function removeSpecifique(index: number) {
    onChange({ ...data, specifiques: data.specifiques.filter((_, i) => i !== index) });
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[#1e3a5f]">Objectifs de la recherche</h2>
      <p className="text-sm text-gray-500">
        Les objectifs doivent être SMART : Spécifiques, Mesurables, Atteignables, Réalistes, Temporellement définis.
      </p>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Objectif général *</label>
        <p className="text-xs text-gray-400 mb-2">L&apos;objectif principal qui guide toute l&apos;étude.</p>
        <textarea
          value={data.general}
          onChange={(e) => onChange({ ...data, general: e.target.value })}
          rows={3}
          placeholder="Ex : Évaluer l'impact de [intervention] sur [outcome] chez [population] au cours de [période]."
          className={textareaClass}
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <div>
            <label className="block text-sm font-medium text-gray-700">Objectifs spécifiques</label>
            <p className="text-xs text-gray-400">Objectifs secondaires ou sous-objectifs.</p>
          </div>
          <button
            onClick={addSpecifique}
            className="text-xs bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-1.5 rounded-lg font-medium transition-colors"
          >
            + Ajouter
          </button>
        </div>

        <div className="space-y-2">
          {data.specifiques.map((obj, i) => (
            <div key={i} className="flex gap-2 items-start">
              <span className="mt-2.5 text-xs font-semibold text-gray-400 w-6 text-right flex-shrink-0">{i + 1}.</span>
              <input
                type="text"
                value={obj}
                onChange={(e) => updateSpecifique(i, e.target.value)}
                placeholder={`Objectif spécifique ${i + 1}...`}
                className={inputClass}
              />
              {data.specifiques.length > 1 && (
                <button
                  onClick={() => removeSpecifique(i)}
                  className="mt-2 text-gray-300 hover:text-red-400 transition-colors text-lg leading-none"
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
