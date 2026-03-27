'use client';
import { Protocol } from '@/lib/types';

interface Props {
  data: Protocol['resume'];
  onChange: (data: Protocol['resume']) => void;
}

const textareaClass = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all resize-none";

export default function Step02_Resume({ data, onChange }: Props) {
  const wordCount = data.texte.trim() ? data.texte.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold text-[#1e3a5f]">Résumé (Abstract)</h2>
      <p className="text-sm text-gray-500">
        Synthèse concise du protocole couvrant le contexte, les objectifs, la méthodologie et les résultats attendus.
        Recommandé : environ 250–350 mots.
      </p>

      <div>
        <div className="flex justify-between items-center mb-1">
          <label className="text-sm font-medium text-gray-700">Texte du résumé</label>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${wordCount < 150 ? 'bg-yellow-50 text-yellow-600' : wordCount <= 400 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
            {wordCount} mot{wordCount !== 1 ? 's' : ''}
          </span>
        </div>
        <textarea
          value={data.texte}
          onChange={(e) => onChange({ texte: e.target.value })}
          rows={12}
          placeholder="Contexte : [Décrivez la problématique et sa pertinence]

Objectifs : [Énoncez les objectifs principaux de l'étude]

Méthodes : [Décrivez brièvement le design, la population et les interventions]

Résultats attendus : [Précisez les outcomes attendus et leur utilité]

Conclusion : [Impact attendu et contribution au domaine]"
          className={textareaClass}
        />
        <p className="text-xs text-gray-400 mt-1">
          {wordCount < 150 && 'Trop court. '}
          {wordCount > 400 && 'Trop long. '}
          Idéalement entre 250 et 350 mots.
        </p>
      </div>
    </div>
  );
}
