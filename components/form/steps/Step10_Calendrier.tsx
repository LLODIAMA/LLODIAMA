'use client';
import { v4 as uuidv4 } from 'uuid';
import { Protocol, CalendrierEtape } from '@/lib/types';

interface Props {
  data: Protocol['calendrier'];
  onChange: (data: Protocol['calendrier']) => void;
}

const inputClass = "w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all";

const ETAPES_TYPES = [
  'Revue de littérature',
  'Élaboration des outils',
  'Soumission éthique',
  'Recrutement des participants',
  'Collecte des données',
  "Saisie et nettoyage des données",
  'Analyse des données',
  'Rédaction du rapport',
  'Publication / Dissémination',
  'Autre',
];

export default function Step10_Calendrier({ data, onChange }: Props) {
  function addEtape() {
    onChange({
      etapes: [...data.etapes, { id: uuidv4(), etape: '', dateDebut: '', dateFin: '', responsable: '' }],
    });
  }

  function updateEtape(id: string, field: keyof CalendrierEtape, value: string) {
    onChange({
      etapes: data.etapes.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    });
  }

  function removeEtape(id: string) {
    onChange({ etapes: data.etapes.filter((e) => e.id !== id) });
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[#1e3a5f]">Calendrier prévisionnel</h2>
      <p className="text-sm text-gray-500">Planifiez les grandes étapes de votre recherche avec les dates prévues et les responsables.</p>

      {data.etapes.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
          <div className="text-3xl mb-2">📅</div>
          <p className="text-gray-400 text-sm mb-3">Aucune étape planifiée</p>
          <button onClick={addEtape} className="text-sm bg-[#1e3a5f] text-white px-4 py-2 rounded-lg hover:bg-[#152c4a] transition-colors">
            Ajouter une étape
          </button>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-3 py-2 font-medium text-gray-600 w-1/12">#</th>
                  <th className="px-3 py-2 font-medium text-gray-600 w-4/12">Étape / Activité</th>
                  <th className="px-3 py-2 font-medium text-gray-600 w-2/12">Début</th>
                  <th className="px-3 py-2 font-medium text-gray-600 w-2/12">Fin</th>
                  <th className="px-3 py-2 font-medium text-gray-600 w-2/12">Responsable</th>
                  <th className="px-3 py-2 w-1/12"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {data.etapes.map((etape, i) => (
                  <tr key={etape.id} className="bg-white hover:bg-gray-50/50">
                    <td className="px-3 py-2 text-gray-400 font-medium">{i + 1}</td>
                    <td className="px-3 py-2">
                      <select
                        value={etape.etape}
                        onChange={(e) => updateEtape(etape.id, 'etape', e.target.value)}
                        className={inputClass}
                      >
                        <option value="">Choisir...</option>
                        {ETAPES_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </td>
                    <td className="px-3 py-2">
                      <input type="date" value={etape.dateDebut}
                        onChange={(e) => updateEtape(etape.id, 'dateDebut', e.target.value)} className={inputClass} />
                    </td>
                    <td className="px-3 py-2">
                      <input type="date" value={etape.dateFin}
                        onChange={(e) => updateEtape(etape.id, 'dateFin', e.target.value)} className={inputClass} />
                    </td>
                    <td className="px-3 py-2">
                      <input type="text" value={etape.responsable}
                        onChange={(e) => updateEtape(etape.id, 'responsable', e.target.value)}
                        placeholder="Nom..." className={inputClass} />
                    </td>
                    <td className="px-3 py-2 text-center">
                      <button onClick={() => removeEtape(etape.id)} className="text-gray-300 hover:text-red-400 transition-colors text-lg">×</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button onClick={addEtape} className="text-sm bg-blue-50 text-blue-700 hover:bg-blue-100 px-4 py-2 rounded-lg font-medium transition-colors">
            + Ajouter une étape
          </button>
        </>
      )}
    </div>
  );
}
