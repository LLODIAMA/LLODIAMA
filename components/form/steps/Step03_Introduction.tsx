'use client';
import { Protocol } from '@/lib/types';

interface Props {
  data: Protocol['introduction'];
  onChange: (data: Protocol['introduction']) => void;
}

function set(data: Protocol['introduction'], field: keyof Protocol['introduction'], value: string) {
  return { ...data, [field]: value };
}

const textareaClass = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all resize-none";

export default function Step03_Introduction({ data, onChange }: Props) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-[#1e3a5f]">Introduction et justification</h2>
      <p className="text-sm text-gray-500">Présentez le contexte scientifique, la revue de la littérature et la justification de votre étude.</p>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Problématique</label>
        <p className="text-xs text-gray-400 mb-2">Quel est le problème scientifique ou de santé publique que cette recherche cherche à résoudre ?</p>
        <textarea
          value={data.problematique}
          onChange={(e) => onChange(set(data, 'problematique', e.target.value))}
          rows={5}
          placeholder="Décrivez clairement la problématique de recherche, son ampleur et son importance..."
          className={textareaClass}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Revue de la littérature</label>
        <p className="text-xs text-gray-400 mb-2">Que sait-on déjà sur ce sujet ? Quelles sont les lacunes dans les connaissances actuelles ?</p>
        <textarea
          value={data.revueLitterature}
          onChange={(e) => onChange(set(data, 'revueLitterature', e.target.value))}
          rows={7}
          placeholder="Synthèse des études antérieures pertinentes, identification des lacunes et contradictions dans la littérature..."
          className={textareaClass}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Justification de l&apos;étude</label>
        <p className="text-xs text-gray-400 mb-2">Pourquoi cette étude est-elle nécessaire maintenant ? Quel sera son apport ?</p>
        <textarea
          value={data.justification}
          onChange={(e) => onChange(set(data, 'justification', e.target.value))}
          rows={5}
          placeholder="Justifiez la pertinence scientifique, clinique ou sociale de votre étude, et l'originalité de votre approche..."
          className={textareaClass}
        />
      </div>
    </div>
  );
}
