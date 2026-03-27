'use client';
import { v4 as uuidv4 } from 'uuid';
import { Protocol, BudgetLigne } from '@/lib/types';

interface Props {
  data: Protocol['budget'];
  onChange: (data: Protocol['budget']) => void;
}

const inputClass = "w-full border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all";

const CATEGORIES = [
  'Personnel',
  'Équipement',
  'Consommables / Matériel',
  'Frais de laboratoire',
  'Publications / Dissémination',
  'Déplacements / Conférences',
  'Formations',
  'Honoraires / Consultants',
  'Frais administratifs',
  'Divers',
];

export default function Step09_Budget({ data, onChange }: Props) {
  function addLigne() {
    onChange({
      lignes: [...data.lignes, { id: uuidv4(), description: '', montant: 0, justification: '' }],
    });
  }

  function updateLigne(id: string, field: keyof BudgetLigne, value: string | number) {
    onChange({
      lignes: data.lignes.map((l) => (l.id === id ? { ...l, [field]: value } : l)),
    });
  }

  function removeLigne(id: string) {
    onChange({ lignes: data.lignes.filter((l) => l.id !== id) });
  }

  const total = data.lignes.reduce((sum, l) => sum + (Number(l.montant) || 0), 0);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[#1e3a5f]">Budget prévisionnel</h2>
      <p className="text-sm text-gray-500">Estimez les coûts nécessaires à la réalisation de votre étude.</p>

      {data.lignes.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
          <div className="text-3xl mb-2">💰</div>
          <p className="text-gray-400 text-sm mb-3">Aucune ligne budgétaire ajoutée</p>
          <button onClick={addLigne} className="text-sm bg-[#1e3a5f] text-white px-4 py-2 rounded-lg hover:bg-[#152c4a] transition-colors">
            Ajouter une ligne budgétaire
          </button>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl border border-gray-100 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left">
                  <th className="px-3 py-2 font-medium text-gray-600 w-5/12">Description / Catégorie</th>
                  <th className="px-3 py-2 font-medium text-gray-600 w-2/12">Montant (FCFA)</th>
                  <th className="px-3 py-2 font-medium text-gray-600 w-4/12">Justification</th>
                  <th className="px-3 py-2 w-1/12"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {data.lignes.map((ligne) => (
                  <tr key={ligne.id} className="bg-white hover:bg-gray-50/50">
                    <td className="px-3 py-2">
                      <select
                        value={ligne.description}
                        onChange={(e) => updateLigne(ligne.id, 'description', e.target.value)}
                        className={inputClass}
                      >
                        <option value="">Catégorie...</option>
                        {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        value={ligne.montant || ''}
                        onChange={(e) => updateLigne(ligne.id, 'montant', parseFloat(e.target.value) || 0)}
                        placeholder="0"
                        min="0"
                        className={inputClass}
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        value={ligne.justification}
                        onChange={(e) => updateLigne(ligne.id, 'justification', e.target.value)}
                        placeholder="Justification..."
                        className={inputClass}
                      />
                    </td>
                    <td className="px-3 py-2 text-center">
                      <button onClick={() => removeLigne(ligne.id)} className="text-gray-300 hover:text-red-400 transition-colors text-lg">×</button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-blue-50 font-semibold">
                  <td className="px-3 py-2 text-gray-700">Total</td>
                  <td className="px-3 py-2 text-[#1e3a5f]">{total.toLocaleString('fr-FR')} FCFA</td>
                  <td colSpan={2}></td>
                </tr>
              </tfoot>
            </table>
          </div>
          <button onClick={addLigne} className="text-sm bg-blue-50 text-blue-700 hover:bg-blue-100 px-4 py-2 rounded-lg font-medium transition-colors">
            + Ajouter une ligne
          </button>
        </>
      )}
    </div>
  );
}
