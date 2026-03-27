import { Protocol, TemplateType, emptyProtocol } from './types';

export interface TemplateInfo {
  id: TemplateType;
  label: string;
  description: string;
  icon: string;
  color: string;
}

export const TEMPLATE_INFO: TemplateInfo[] = [
  {
    id: 'clinique',
    label: 'Recherche Clinique',
    description: 'Essais cliniques, études interventionnelles, pharmacologie clinique.',
    icon: '🏥',
    color: 'bg-blue-50 border-blue-200',
  },
  {
    id: 'epidemiologique',
    label: 'Épidémiologique',
    description: 'Études de cohorte, cas-témoins, transversales, surveillance épidémiologique.',
    icon: '📊',
    color: 'bg-green-50 border-green-200',
  },
  {
    id: 'fondamentale',
    label: 'Recherche Fondamentale',
    description: 'Recherche in vitro, expérimentale, biologie moléculaire, génomique.',
    icon: '🔬',
    color: 'bg-purple-50 border-purple-200',
  },
  {
    id: 'custom',
    label: 'Protocole Vierge',
    description: 'Commencez à partir d\'un formulaire vide, adapté à tout type de recherche.',
    icon: '📄',
    color: 'bg-gray-50 border-gray-200',
  },
];

function cliniqueTemplate(): Omit<Protocol, 'id' | 'createdAt' | 'updatedAt'> {
  const base = emptyProtocol('clinique');
  return {
    ...base,
    infosGenerales: {
      ...base.infosGenerales,
      typeEtude: 'Essai clinique randomisé contrôlé',
    },
    introduction: {
      problematique: 'Décrivez le problème clinique ou la question médicale non résolue qui justifie cette étude.',
      revueLitterature: 'Synthèse des données existantes sur le sujet, lacunes identifiées dans la littérature.',
      justification: 'Justification de la nécessité de cet essai clinique et de son apport potentiel pour les patients.',
    },
    objectifs: {
      general: 'Évaluer l\'efficacité et la sécurité de [intervention] chez des patients atteints de [condition].',
      specifiques: [
        'Mesurer le critère de jugement principal [outcome] à [délai].',
        'Évaluer les effets secondaires et la tolérance du traitement.',
        'Analyser les critères de jugement secondaires pré-spécifiés.',
      ],
    },
    hypotheses: {
      hypotheses: [
        'H0 : Il n\'existe pas de différence significative entre les groupes pour le critère principal.',
        'H1 : L\'intervention expérimentale améliore significativement le critère principal vs contrôle.',
      ],
    },
    methodologie: {
      ...base.methodologie,
      typeEtude: 'Essai clinique randomisé, en double aveugle, contrôlé par placebo, multicentrique.',
      criteresInclusion: [
        'Âge ≥ 18 ans',
        'Diagnostic confirmé de [maladie] selon les critères [référence]',
        'Consentement éclairé signé',
        'Absence de contre-indication au traitement étudié',
      ],
      criteresExclusion: [
        'Femmes enceintes ou allaitantes',
        'Insuffisance rénale ou hépatique sévère',
        'Participation simultanée à un autre essai clinique',
        'Allergie connue aux composants du traitement',
      ],
      methodEchantillonnage: 'Randomisation par blocs stratifiée selon le centre et [facteur de stratification].',
      outilsCollecte: 'Cahier d\'observation électronique (e-CRF), examens biologiques standardisés, évaluations cliniques.',
    },
    ethique: {
      comiteEthique: 'Soumission au Comité de Protection des Personnes (CPP) / Comité d\'éthique institutionnel.',
      consentement: 'Consentement éclairé écrit obligatoire pour chaque participant avant toute procédure d\'étude.',
      confidentialite: 'Données codifiées, accès restreint, conformité au RGPD et aux bonnes pratiques cliniques (BPC).',
      risques: 'Surveillance des événements indésirables, comité de surveillance indépendant (DSMB) prévu.',
    },
  };
}

function epidemiologiqueTemplate(): Omit<Protocol, 'id' | 'createdAt' | 'updatedAt'> {
  const base = emptyProtocol('epidemiologique');
  return {
    ...base,
    infosGenerales: {
      ...base.infosGenerales,
      typeEtude: 'Étude de cohorte prospective',
    },
    introduction: {
      problematique: 'Décrivez la problématique de santé publique étudiée et son importance épidémiologique.',
      revueLitterature: 'État des connaissances sur la distribution et les déterminants de [maladie/facteur] dans la population.',
      justification: 'Justification épidémiologique de l\'étude et impact attendu sur la santé publique.',
    },
    objectifs: {
      general: 'Déterminer l\'incidence/prévalence de [maladie/facteur] et ses facteurs associés dans [population].',
      specifiques: [
        'Estimer la fréquence de [maladie] dans la population cible.',
        'Identifier les facteurs de risque principaux.',
        'Analyser l\'association entre [exposition] et [outcome].',
      ],
    },
    methodologie: {
      ...base.methodologie,
      typeEtude: 'Étude épidémiologique observationnelle, cohorte prospective, multisite.',
      criteresInclusion: [
        'Résidents de [zone géographique] depuis au moins 6 mois',
        'Âge compris entre [X] et [Y] ans',
        'Consentement à la participation',
      ],
      criteresExclusion: [
        'Refus de participer',
        'Incapacité à répondre aux questionnaires',
        'Prévalence déjà connue de la condition étudiée',
      ],
      methodEchantillonnage: 'Échantillonnage aléatoire stratifié par âge, sexe et zone géographique.',
      outilsCollecte: 'Questionnaires validés, entretiens structurés, données de registres existants.',
    },
    ethique: {
      comiteEthique: 'Approbation du comité d\'éthique de la recherche de [institution].',
      consentement: 'Consentement éclairé des participants, information complète sur les objectifs et l\'utilisation des données.',
      confidentialite: 'Anonymisation des données, stockage sécurisé, accès contrôlé.',
      risques: 'Risques minimes ; procédure de retrait à tout moment garantie.',
    },
  };
}

function fondamentaleTemplate(): Omit<Protocol, 'id' | 'createdAt' | 'updatedAt'> {
  const base = emptyProtocol('fondamentale');
  return {
    ...base,
    infosGenerales: {
      ...base.infosGenerales,
      typeEtude: 'Recherche expérimentale in vitro / in vivo',
    },
    introduction: {
      problematique: 'Décrivez la question scientifique fondamentale et les mécanismes biologiques à explorer.',
      revueLitterature: 'Revue des connaissances actuelles sur [mécanisme/molécule/voie biologique].',
      justification: 'Originalité scientifique de l\'approche et potentiel de découverte.',
    },
    objectifs: {
      general: 'Élucider le rôle de [gène/protéine/mécanisme] dans [processus biologique].',
      specifiques: [
        'Caractériser l\'expression de [cible] dans les modèles cellulaires.',
        'Évaluer l\'impact fonctionnel de la modulation de [cible].',
        'Identifier les voies de signalisation impliquées.',
      ],
    },
    methodologie: {
      ...base.methodologie,
      typeEtude: 'Étude expérimentale in vitro avec validation in vivo sur modèle animal.',
      population: 'Lignées cellulaires : [préciser]. Modèle animal : [espèce, souche, âge].',
      criteresInclusion: [
        'Lignées cellulaires certifiées et mycoplasmose-négatives',
        'Animaux de génotype confirmé',
        'Matériaux biologiques de qualité validée',
      ],
      criteresExclusion: [
        'Contamination des cultures',
        'Non-conformité des matériaux aux standards qualité',
      ],
      outilsCollecte: 'Western blot, PCR quantitative, immunofluorescence, cytométrie en flux, séquençage NGS.',
      procedureCollecte: 'Protocoles de laboratoire standardisés, contrôles internes systématiques, triplicats biologiques.',
    },
    ethique: {
      comiteEthique: 'Approbation du comité d\'éthique pour l\'expérimentation animale (si applicable).',
      consentement: 'Non applicable pour études in vitro. Pour études in vivo : agrément institutionnel pour l\'expérimentation animale.',
      confidentialite: 'Données de laboratoire sécurisées, accès restreint aux membres de l\'équipe.',
      risques: 'Gestion des risques biologiques selon les normes de biosécurité applicables (BSL-[niveau]).',
    },
  };
}

export function getTemplate(type: TemplateType): Omit<Protocol, 'id' | 'createdAt' | 'updatedAt'> {
  switch (type) {
    case 'clinique': return cliniqueTemplate();
    case 'epidemiologique': return epidemiologiqueTemplate();
    case 'fondamentale': return fondamentaleTemplate();
    default: return emptyProtocol('custom');
  }
}
