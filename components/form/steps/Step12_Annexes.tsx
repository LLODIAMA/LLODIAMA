'use client';
import { Protocol } from '@/lib/types';

interface Props {
  data: Protocol['annexes'];
  onChange: (data: Protocol['annexes']) => void;
}

const textareaClass = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all resize-none";

export default function Step12_Annexes({ data, onChange }: Props) {
  function update(index: number, value: string) {
    const updated = [...data.descriptions];
    updated[index] = value;
    onChange({ descriptions: updated });
  }

  function add() {
    onChange({ descriptions: [...data.descriptions, ''] });
  }

  function remove(index: number) {
    onChange({ descriptions: data.descriptions.filter((_, i) => i !== index) });
  }

  const EXAMPLES = [
    'Formulaire de consentement éclairé',
    'Questionnaire / grille de collecte',
    'Lettre d\'approbation du comité d\'éthique',
    'Lettre de soutien institutionnel',
    'CV du chercheur principal',
    'Fiche d\'information aux participants',
    'Guide d\'entretien',
    'Protocole de laboratoire',
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[#1e3a5f]">Annexes</h2>
      <p className="text-sm text-gray-500">
        Listez les documents annexés au protocole (questionnaires, formulaires de consentement, lettres d&apos;approbation, etc.).
      </p>

      <div>
        <p className="text-xs font-medium text-gray-500 mb-2">Documents couramment annexés :</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              onClick={() => {
                if (!data.descriptions.includes(ex)) {
                  onChange({ descriptions: [...data.descriptions.filter(d => d.trim()), ex] });
                }
              }}
              className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-full transition-colors"
            >
              + {ex}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-gray-700">Documents annexés</label>
          <button onClick={add} className="text-xs bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-1.5 rounded-lg font-medium transition-colors">
            + Ajouter
          </button>
        </div>

        <div className="space-y-2">
          {data.descriptions.map((desc, i) => (
            <div key={i} className="flex gap-2 items-start">
              <span className="mt-2.5 text-xs font-semibold text-gray-400 w-8 text-right flex-shrink-0">
                {String.fromCharCode(65 + i)}.
              </span>
              <textarea
                value={desc}
                onChange={(e) => update(i, e.target.value)}
                rows={2}
                placeholder={`Description de l'Annexe ${String.fromCharCode(65 + i)}...`}
                className={textareaClass}
              />
              {data.descriptions.length > 1 && (
                <button onClick={() => remove(i)} className="mt-2 text-gray-300 hover:text-red-400 transition-colors text-lg">×</button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-green-50 border border-green-100 rounded-xl p-4 text-sm text-green-800">
        <strong>Félicitations !</strong> Vous avez complété toutes les sections du protocole. Cliquez sur
        &quot;Aperçu &amp; Export PDF&quot; pour visualiser et télécharger votre protocole finalisé.
      </div>
    </div>
  );
}
