'use client';
import { Protocol } from '@/lib/types';

interface Props {
  data: Protocol['methodologie'];
  onChange: (data: Protocol['methodologie']) => void;
}

function set(data: Protocol['methodologie'], field: keyof Protocol['methodologie'], value: string | string[]) {
  return { ...data, [field]: value };
}

const inputClass = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all";
const textareaClass = inputClass + " resize-none";

function ListEditor({
  label, items, onChange, placeholder,
}: { label: string; items: string[]; onChange: (items: string[]) => void; placeholder: string }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <button
          onClick={() => onChange([...items, ''])}
          className="text-xs bg-blue-50 text-blue-700 hover:bg-blue-100 px-3 py-1.5 rounded-lg font-medium transition-colors"
        >+ Ajouter</button>
      </div>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex gap-2 items-center">
            <span className="text-gray-300 text-base flex-shrink-0">•</span>
            <input
              type="text"
              value={item}
              onChange={(e) => { const u = [...items]; u[i] = e.target.value; onChange(u); }}
              placeholder={`${placeholder} ${i + 1}...`}
              className={inputClass}
            />
            {items.length > 1 && (
              <button onClick={() => onChange(items.filter((_, j) => j !== i))} className="text-gray-300 hover:text-red-400 transition-colors text-lg">×</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Step06_Methodologie({ data, onChange }: Props) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[#1e3a5f]">Méthodologie</h2>
      <p className="text-sm text-gray-500">Décrivez en détail le design de votre étude et les procédures de collecte des données.</p>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Design de l&apos;étude *</label>
        <textarea value={data.typeEtude} onChange={(e) => onChange(set(data, 'typeEtude', e.target.value))}
          rows={2} placeholder="Ex : Étude randomisée contrôlée, en double aveugle, multicentrique..." className={textareaClass} />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Population cible *</label>
        <textarea value={data.population} onChange={(e) => onChange(set(data, 'population', e.target.value))}
          rows={3} placeholder="Décrivez la population cible : qui sont les participants, dans quel contexte..." className={textareaClass} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ListEditor label="Critères d'inclusion" items={data.criteresInclusion}
          onChange={(v) => onChange(set(data, 'criteresInclusion', v))} placeholder="Critère d'inclusion" />
        <ListEditor label="Critères d'exclusion" items={data.criteresExclusion}
          onChange={(v) => onChange(set(data, 'criteresExclusion', v))} placeholder="Critère d'exclusion" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Taille de l&apos;échantillon</label>
          <input type="text" value={data.tailleEchantillon}
            onChange={(e) => onChange(set(data, 'tailleEchantillon', e.target.value))}
            placeholder="Ex : n=120 (60 par groupe), calcul de puissance basé sur α=0.05..." className={inputClass} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Méthode d&apos;échantillonnage</label>
          <input type="text" value={data.methodEchantillonnage}
            onChange={(e) => onChange(set(data, 'methodEchantillonnage', e.target.value))}
            placeholder="Ex : Aléatoire stratifié, quota, convenance..." className={inputClass} />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Outils de collecte des données</label>
        <textarea value={data.outilsCollecte} onChange={(e) => onChange(set(data, 'outilsCollecte', e.target.value))}
          rows={3} placeholder="Questionnaires, entretiens, examens cliniques, analyses biologiques, imagerie..." className={textareaClass} />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Procédure de collecte</label>
        <textarea value={data.procedureCollecte} onChange={(e) => onChange(set(data, 'procedureCollecte', e.target.value))}
          rows={4} placeholder="Décrivez étape par étape comment les données seront collectées..." className={textareaClass} />
      </div>
    </div>
  );
}
