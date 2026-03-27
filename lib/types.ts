export type TemplateType = 'clinique' | 'epidemiologique' | 'fondamentale' | 'custom';

export interface BudgetLigne {
  id: string;
  description: string;
  montant: number;
  justification: string;
}

export interface CalendrierEtape {
  id: string;
  etape: string;
  dateDebut: string;
  dateFin: string;
  responsable: string;
}

export interface Protocol {
  id: string;
  createdAt: string;
  updatedAt: string;
  template: TemplateType;
  infosGenerales: {
    titre: string;
    chercheurPrincipal: string;
    coCherceurs: string;
    institution: string;
    departement: string;
    dateDebut: string;
    dateFin: string;
    typeEtude: string;
    numeroProtocole: string;
    version: string;
  };
  resume: {
    texte: string;
  };
  introduction: {
    problematique: string;
    revueLitterature: string;
    justification: string;
  };
  objectifs: {
    general: string;
    specifiques: string[];
  };
  hypotheses: {
    hypotheses: string[];
  };
  methodologie: {
    typeEtude: string;
    population: string;
    criteresInclusion: string[];
    criteresExclusion: string[];
    tailleEchantillon: string;
    methodEchantillonnage: string;
    outilsCollecte: string;
    procedureCollecte: string;
  };
  analyse: {
    methodes: string;
    logiciels: string;
    variables: string;
  };
  ethique: {
    comiteEthique: string;
    consentement: string;
    confidentialite: string;
    risques: string;
  };
  budget: {
    lignes: BudgetLigne[];
  };
  calendrier: {
    etapes: CalendrierEtape[];
  };
  bibliographie: {
    references: string[];
  };
  annexes: {
    descriptions: string[];
  };
}

export const STEPS = [
  { id: 1, label: 'Informations générales', short: 'Infos' },
  { id: 2, label: 'Résumé', short: 'Résumé' },
  { id: 3, label: 'Introduction', short: 'Intro' },
  { id: 4, label: 'Objectifs', short: 'Objectifs' },
  { id: 5, label: 'Hypothèses', short: 'Hypothèses' },
  { id: 6, label: 'Méthodologie', short: 'Méthodo' },
  { id: 7, label: "Plan d'analyse", short: 'Analyse' },
  { id: 8, label: 'Éthique', short: 'Éthique' },
  { id: 9, label: 'Budget', short: 'Budget' },
  { id: 10, label: 'Calendrier', short: 'Calendrier' },
  { id: 11, label: 'Bibliographie', short: 'Biblio' },
  { id: 12, label: 'Annexes', short: 'Annexes' },
] as const;

export const emptyProtocol = (template: TemplateType = 'custom'): Omit<Protocol, 'id' | 'createdAt' | 'updatedAt'> => ({
  template,
  infosGenerales: {
    titre: '',
    chercheurPrincipal: '',
    coCherceurs: '',
    institution: '',
    departement: '',
    dateDebut: '',
    dateFin: '',
    typeEtude: '',
    numeroProtocole: '',
    version: '1.0',
  },
  resume: { texte: '' },
  introduction: { problematique: '', revueLitterature: '', justification: '' },
  objectifs: { general: '', specifiques: [''] },
  hypotheses: { hypotheses: [''] },
  methodologie: {
    typeEtude: '',
    population: '',
    criteresInclusion: [''],
    criteresExclusion: [''],
    tailleEchantillon: '',
    methodEchantillonnage: '',
    outilsCollecte: '',
    procedureCollecte: '',
  },
  analyse: { methodes: '', logiciels: '', variables: '' },
  ethique: { comiteEthique: '', consentement: '', confidentialite: '', risques: '' },
  budget: { lignes: [] },
  calendrier: { etapes: [] },
  bibliographie: { references: [''] },
  annexes: { descriptions: [''] },
});
