'use client';
import { Protocol } from '@/lib/types';

interface Props {
  data: Protocol['analyse'];
  onChange: (data: Protocol['analyse']) => void;
}

function set(data: Protocol['analyse'], field: keyof Protocol['analyse'], value: string) {
  return { ...data, [field]: value };
}

const textareaClass = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all resize-none";
const inputClass = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all";

export default function Step07_Analyse({ data, onChange }: Props) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[#1e3a5f]">Plan d&apos;analyse statistique</h2>
      <p className="text-sm text-gray-500">Décrivez les méthodes statistiques qui seront utilisées pour analyser les données.</p>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Variables d&apos;intérêt</label>
        <p className="text-xs text-gray-400 mb-2">Variables dépendantes (outcomes), indépendantes (expositions), de confusion et modificatrices d&apos;effet.</p>
        <textarea value={data.variables} onChange={(e) => onChange(set(data, 'variables', e.target.value))}
          rows={4}
          placeholder="Variable principale (outcome) : ...
Variables secondaires : ...
Variables explicatives : ...
Variables de contrôle/ajustement : ..."
          className={textareaClass} />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Méthodes statistiques</label>
        <p className="text-xs text-gray-400 mb-2">Tests statistiques, modèles de régression, méthodes de survie, méthodes de correction pour données manquantes, etc.</p>
        <textarea value={data.methodes} onChange={(e) => onChange(set(data, 'methodes', e.target.value))}
          rows={6}
          placeholder="Ex :
- Analyse descriptive : moyennes ± écarts-types, fréquences et pourcentages
- Comparaison entre groupes : test t de Student ou test de Mann-Whitney selon la distribution
- Analyses de régression : régression logistique multivariée pour les facteurs associés
- Seuil de significativité : p < 0,05
- Gestion des données manquantes : imputation multiple..."
          className={textareaClass} />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Logiciels d&apos;analyse</label>
        <input type="text" value={data.logiciels} onChange={(e) => onChange(set(data, 'logiciels', e.target.value))}
          placeholder="Ex : R (version 4.x), SPSS version 27, Stata 17, SAS 9.4, Python (scipy, statsmodels)..."
          className={inputClass} />
      </div>
    </div>
  );
}
