'use client';
import { Protocol } from '@/lib/types';

interface Props {
  data: Protocol['ethique'];
  onChange: (data: Protocol['ethique']) => void;
}

function set(data: Protocol['ethique'], field: keyof Protocol['ethique'], value: string) {
  return { ...data, [field]: value };
}

const textareaClass = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all resize-none";

export default function Step08_Ethique({ data, onChange }: Props) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[#1e3a5f]">Considérations éthiques</h2>
      <p className="text-sm text-gray-500">
        Toute recherche impliquant des êtres humains ou des données personnelles doit respecter les principes éthiques
        fondamentaux (bienfaisance, non-malfaisance, justice, autonomie).
      </p>

      <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-sm text-amber-800">
        <strong>Rappel :</strong> L&apos;approbation d&apos;un comité d&apos;éthique est obligatoire pour toute recherche sur des sujets humains.
        Conservez les preuves d&apos;approbation.
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Comité d&apos;éthique</label>
        <p className="text-xs text-gray-400 mb-2">Nom du comité, statut d&apos;approbation, numéro de dossier.</p>
        <textarea value={data.comiteEthique} onChange={(e) => onChange(set(data, 'comiteEthique', e.target.value))}
          rows={3} placeholder="Ex : Comité d'Éthique de la Recherche de [Institution], numéro CER-2024-XXX, approbation obtenue le jj/mm/aaaa."
          className={textareaClass} />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Consentement éclairé</label>
        <p className="text-xs text-gray-400 mb-2">Procédure de recueil du consentement, information des participants.</p>
        <textarea value={data.consentement} onChange={(e) => onChange(set(data, 'consentement', e.target.value))}
          rows={3} placeholder="Ex : Formulaire de consentement écrit fourni et signé avant toute procédure. Droit de retrait garanti à tout moment."
          className={textareaClass} />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Confidentialité et protection des données</label>
        <p className="text-xs text-gray-400 mb-2">Mesures de protection des données personnelles (RGPD, anonymisation, sécurité).</p>
        <textarea value={data.confidentialite} onChange={(e) => onChange(set(data, 'confidentialite', e.target.value))}
          rows={3} placeholder="Ex : Données anonymisées dès la collecte, stockage chiffré sur serveur institutionnel sécurisé, accès restreint."
          className={textareaClass} />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Risques et bénéfices</label>
        <p className="text-xs text-gray-400 mb-2">Risques potentiels pour les participants et mesures de mitigation, bénéfices attendus.</p>
        <textarea value={data.risques} onChange={(e) => onChange(set(data, 'risques', e.target.value))}
          rows={3} placeholder="Ex : Risques minimes (questionnaire). Bénéfices : amélioration des connaissances sur... Mesures : suivi médical, assurance..."
          className={textareaClass} />
      </div>
    </div>
  );
}
