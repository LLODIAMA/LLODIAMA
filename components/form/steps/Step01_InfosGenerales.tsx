'use client';
import { Protocol } from '@/lib/types';

interface Props {
  data: Protocol['infosGenerales'];
  onChange: (data: Protocol['infosGenerales']) => void;
}

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {children}
      {hint && <p className="text-xs text-gray-400 mt-1">{hint}</p>}
    </div>
  );
}

const inputClass = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition-all";

export default function Step01_InfosGenerales({ data, onChange }: Props) {
  function set(field: keyof Protocol['infosGenerales'], value: string) {
    onChange({ ...data, [field]: value });
  }

  const TYPE_ETUDE = [
    'Essai clinique randomisé',
    'Étude de cohorte prospective',
    'Étude de cohorte rétrospective',
    'Étude cas-témoins',
    'Étude transversale',
    'Étude descriptive',
    'Recherche expérimentale',
    'Revue systématique',
    'Méta-analyse',
    'Autre',
  ];

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold text-[#1e3a5f]">Informations générales</h2>
      <p className="text-sm text-gray-500">Ces informations permettent d&apos;identifier et de contextualiser votre protocole.</p>

      <Field label="Titre du protocole *" hint="Titre complet et descriptif de la recherche">
        <input
          type="text"
          value={data.titre}
          onChange={(e) => set('titre', e.target.value)}
          placeholder="Ex : Évaluation de l'efficacité du traitement X sur la maladie Y..."
          className={inputClass}
        />
      </Field>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Chercheur principal *">
          <input type="text" value={data.chercheurPrincipal} onChange={(e) => set('chercheurPrincipal', e.target.value)}
            placeholder="Nom Prénom, titre" className={inputClass} />
        </Field>
        <Field label="Co-chercheurs">
          <input type="text" value={data.coCherceurs} onChange={(e) => set('coCherceurs', e.target.value)}
            placeholder="Noms séparés par des virgules" className={inputClass} />
        </Field>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Institution / Établissement *">
          <input type="text" value={data.institution} onChange={(e) => set('institution', e.target.value)}
            placeholder="Université, Hôpital, Centre de recherche..." className={inputClass} />
        </Field>
        <Field label="Département / Laboratoire">
          <input type="text" value={data.departement} onChange={(e) => set('departement', e.target.value)}
            placeholder="Département de médecine, Laboratoire de biologie..." className={inputClass} />
        </Field>
      </div>

      <Field label="Type d&apos;étude *">
        <select value={data.typeEtude} onChange={(e) => set('typeEtude', e.target.value)} className={inputClass}>
          <option value="">Sélectionner un type d&apos;étude...</option>
          {TYPE_ETUDE.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </Field>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Date de début prévue">
          <input type="date" value={data.dateDebut} onChange={(e) => set('dateDebut', e.target.value)} className={inputClass} />
        </Field>
        <Field label="Date de fin prévue">
          <input type="date" value={data.dateFin} onChange={(e) => set('dateFin', e.target.value)} className={inputClass} />
        </Field>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Numéro de protocole" hint="Numéro attribué par l'institution (si applicable)">
          <input type="text" value={data.numeroProtocole} onChange={(e) => set('numeroProtocole', e.target.value)}
            placeholder="Ex : PROT-2024-001" className={inputClass} />
        </Field>
        <Field label="Version du protocole">
          <input type="text" value={data.version} onChange={(e) => set('version', e.target.value)}
            placeholder="Ex : 1.0" className={inputClass} />
        </Field>
      </div>
    </div>
  );
}
