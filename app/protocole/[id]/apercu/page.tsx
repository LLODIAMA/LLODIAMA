'use client';
import { use, useEffect, useState } from 'react';
import { getProtocol } from '@/lib/storage';
import { Protocol } from '@/lib/types';
import { TEMPLATE_INFO } from '@/lib/templates';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="text-base font-bold text-[#1e3a5f] uppercase tracking-wide border-b-2 border-[#1e3a5f] pb-1 mb-3">
        {title}
      </h2>
      <div className="text-sm text-gray-800 leading-relaxed">{children}</div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  const filtered = items.filter((i) => i.trim());
  if (!filtered.length) return <p className="text-gray-400 italic">Non renseigné</p>;
  return (
    <ul className="list-disc list-inside space-y-1">
      {filtered.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
  );
}

function Field({ label, value }: { label: string; value?: string }) {
  if (!value?.trim()) return null;
  return (
    <div className="mb-2">
      <span className="font-semibold text-gray-700">{label} : </span>
      <span>{value}</span>
    </div>
  );
}

export default function ApercuPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [protocol, setProtocol] = useState<Protocol | null>(null);

  useEffect(() => {
    const p = getProtocol(id);
    setProtocol(p);
  }, [id]);

  if (!protocol) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-gray-400">Protocole introuvable.</div>
      </div>
    );
  }

  const templateInfo = TEMPLATE_INFO.find((t) => t.id === protocol.template) ?? TEMPLATE_INFO[3];
  const titre = protocol.infosGenerales.titre || 'Protocole sans titre';
  const total = protocol.budget.lignes.reduce((s, l) => s + (Number(l.montant) || 0), 0);

  return (
    <div>
      {/* Top bar */}
      <div className="flex items-center justify-between mb-6 no-print">
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <a href="/" className="hover:text-[#1e3a5f] transition-colors">Accueil</a>
          <span>/</span>
          <a href={`/protocole/${id}`} className="hover:text-[#1e3a5f] transition-colors">Éditer</a>
          <span>/</span>
          <span className="text-gray-800 font-medium">Aperçu</span>
        </div>
        <div className="flex gap-3">
          <a href={`/protocole/${id}`} className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors">
            ← Modifier
          </a>
          <button
            onClick={() => window.print()}
            className="text-sm bg-[#1e3a5f] hover:bg-[#152c4a] text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            🖨️ Imprimer / PDF
          </button>
        </div>
      </div>

      {/* Document */}
      <div id="protocol-document" className="bg-white rounded-2xl shadow-sm border border-gray-100 max-w-4xl mx-auto print:shadow-none print:border-none print:rounded-none">
        {/* Header */}
        <div className="bg-[#1e3a5f] text-white p-8 rounded-t-2xl print:rounded-none">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="text-blue-200 text-xs font-medium uppercase tracking-widest mb-2">
                {templateInfo.icon} {templateInfo.label}
              </div>
              <h1 className="text-2xl font-bold leading-tight mb-3">{titre}</h1>
              <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-blue-100">
                {protocol.infosGenerales.chercheurPrincipal && (
                  <span>👤 {protocol.infosGenerales.chercheurPrincipal}</span>
                )}
                {protocol.infosGenerales.institution && (
                  <span>🏛️ {protocol.infosGenerales.institution}</span>
                )}
                {protocol.infosGenerales.dateDebut && (
                  <span>📅 {format(new Date(protocol.infosGenerales.dateDebut), 'MMM yyyy', { locale: fr })}</span>
                )}
              </div>
            </div>
            <div className="text-right text-xs text-blue-200 flex-shrink-0">
              {protocol.infosGenerales.numeroProtocole && <div>N° {protocol.infosGenerales.numeroProtocole}</div>}
              <div>Version {protocol.infosGenerales.version || '1.0'}</div>
              <div className="mt-1 text-blue-300">
                {format(new Date(protocol.updatedAt), 'dd/MM/yyyy', { locale: fr })}
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-8">

          {/* Infos générales */}
          <Section title="1. Informations générales">
            <div className="grid grid-cols-2 gap-x-6">
              <Field label="Type d'étude" value={protocol.infosGenerales.typeEtude} />
              <Field label="Département" value={protocol.infosGenerales.departement} />
              <Field label="Co-chercheurs" value={protocol.infosGenerales.coCherceurs} />
              <Field label="Durée" value={
                protocol.infosGenerales.dateDebut && protocol.infosGenerales.dateFin
                  ? `${format(new Date(protocol.infosGenerales.dateDebut), 'dd/MM/yyyy')} – ${format(new Date(protocol.infosGenerales.dateFin), 'dd/MM/yyyy')}`
                  : undefined
              } />
            </div>
          </Section>

          {/* Résumé */}
          {protocol.resume.texte.trim() && (
            <Section title="2. Résumé">
              <p className="whitespace-pre-wrap">{protocol.resume.texte}</p>
            </Section>
          )}

          {/* Introduction */}
          {(protocol.introduction.problematique || protocol.introduction.revueLitterature || protocol.introduction.justification) && (
            <Section title="3. Introduction et justification">
              {protocol.introduction.problematique && (
                <div className="mb-3">
                  <p className="font-semibold mb-1">3.1 Problématique</p>
                  <p className="whitespace-pre-wrap">{protocol.introduction.problematique}</p>
                </div>
              )}
              {protocol.introduction.revueLitterature && (
                <div className="mb-3">
                  <p className="font-semibold mb-1">3.2 Revue de la littérature</p>
                  <p className="whitespace-pre-wrap">{protocol.introduction.revueLitterature}</p>
                </div>
              )}
              {protocol.introduction.justification && (
                <div>
                  <p className="font-semibold mb-1">3.3 Justification</p>
                  <p className="whitespace-pre-wrap">{protocol.introduction.justification}</p>
                </div>
              )}
            </Section>
          )}

          {/* Objectifs */}
          {(protocol.objectifs.general || protocol.objectifs.specifiques.some((s) => s.trim())) && (
            <Section title="4. Objectifs">
              {protocol.objectifs.general && (
                <div className="mb-3">
                  <p className="font-semibold mb-1">4.1 Objectif général</p>
                  <p>{protocol.objectifs.general}</p>
                </div>
              )}
              {protocol.objectifs.specifiques.some((s) => s.trim()) && (
                <div>
                  <p className="font-semibold mb-1">4.2 Objectifs spécifiques</p>
                  <BulletList items={protocol.objectifs.specifiques} />
                </div>
              )}
            </Section>
          )}

          {/* Hypothèses */}
          {protocol.hypotheses.hypotheses.some((h) => h.trim()) && (
            <Section title="5. Hypothèses de recherche">
              <div className="space-y-2">
                {protocol.hypotheses.hypotheses.filter(h => h.trim()).map((h, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="font-bold text-blue-700 flex-shrink-0">H{i} :</span>
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Méthodologie */}
          {protocol.methodologie.typeEtude && (
            <Section title="6. Méthodologie">
              <Field label="Design de l'étude" value={protocol.methodologie.typeEtude} />
              <Field label="Population" value={protocol.methodologie.population} />
              <Field label="Taille de l'échantillon" value={protocol.methodologie.tailleEchantillon} />
              <Field label="Méthode d'échantillonnage" value={protocol.methodologie.methodEchantillonnage} />
              {protocol.methodologie.criteresInclusion.some(c => c.trim()) && (
                <div className="mb-2">
                  <p className="font-semibold text-gray-700 mb-1">Critères d&apos;inclusion :</p>
                  <BulletList items={protocol.methodologie.criteresInclusion} />
                </div>
              )}
              {protocol.methodologie.criteresExclusion.some(c => c.trim()) && (
                <div className="mb-2">
                  <p className="font-semibold text-gray-700 mb-1">Critères d&apos;exclusion :</p>
                  <BulletList items={protocol.methodologie.criteresExclusion} />
                </div>
              )}
              <Field label="Outils de collecte" value={protocol.methodologie.outilsCollecte} />
              <Field label="Procédure de collecte" value={protocol.methodologie.procedureCollecte} />
            </Section>
          )}

          {/* Analyse */}
          {(protocol.analyse.methodes || protocol.analyse.variables || protocol.analyse.logiciels) && (
            <Section title="7. Plan d'analyse statistique">
              <Field label="Variables" value={protocol.analyse.variables} />
              <Field label="Méthodes" value={protocol.analyse.methodes} />
              <Field label="Logiciels" value={protocol.analyse.logiciels} />
            </Section>
          )}

          {/* Éthique */}
          {(protocol.ethique.comiteEthique || protocol.ethique.consentement) && (
            <Section title="8. Considérations éthiques">
              <Field label="Comité d'éthique" value={protocol.ethique.comiteEthique} />
              <Field label="Consentement" value={protocol.ethique.consentement} />
              <Field label="Confidentialité" value={protocol.ethique.confidentialite} />
              <Field label="Risques et bénéfices" value={protocol.ethique.risques} />
            </Section>
          )}

          {/* Budget */}
          {protocol.budget.lignes.length > 0 && (
            <Section title="9. Budget prévisionnel">
              <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    <th className="px-3 py-2 font-medium text-gray-600">Catégorie</th>
                    <th className="px-3 py-2 font-medium text-gray-600 text-right">Montant (FCFA)</th>
                    <th className="px-3 py-2 font-medium text-gray-600">Justification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {protocol.budget.lignes.map((l) => (
                    <tr key={l.id}>
                      <td className="px-3 py-2">{l.description}</td>
                      <td className="px-3 py-2 text-right font-medium">{Number(l.montant).toLocaleString('fr-FR')}</td>
                      <td className="px-3 py-2 text-gray-600">{l.justification}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-blue-50 font-bold">
                    <td className="px-3 py-2">Total</td>
                    <td className="px-3 py-2 text-right text-[#1e3a5f]">{total.toLocaleString('fr-FR')} FCFA</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </Section>
          )}

          {/* Calendrier */}
          {protocol.calendrier.etapes.length > 0 && (
            <Section title="10. Calendrier prévisionnel">
              <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    <th className="px-3 py-2 font-medium text-gray-600">#</th>
                    <th className="px-3 py-2 font-medium text-gray-600">Étape</th>
                    <th className="px-3 py-2 font-medium text-gray-600">Début</th>
                    <th className="px-3 py-2 font-medium text-gray-600">Fin</th>
                    <th className="px-3 py-2 font-medium text-gray-600">Responsable</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {protocol.calendrier.etapes.map((e, i) => (
                    <tr key={e.id}>
                      <td className="px-3 py-2 text-gray-400">{i + 1}</td>
                      <td className="px-3 py-2">{e.etape}</td>
                      <td className="px-3 py-2">{e.dateDebut ? format(new Date(e.dateDebut), 'dd/MM/yyyy') : ''}</td>
                      <td className="px-3 py-2">{e.dateFin ? format(new Date(e.dateFin), 'dd/MM/yyyy') : ''}</td>
                      <td className="px-3 py-2">{e.responsable}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Section>
          )}

          {/* Bibliographie */}
          {protocol.bibliographie.references.some((r) => r.trim()) && (
            <Section title="11. Bibliographie">
              <ol className="list-decimal list-inside space-y-2">
                {protocol.bibliographie.references.filter(r => r.trim()).map((ref, i) => (
                  <li key={i} className="leading-relaxed">{ref}</li>
                ))}
              </ol>
            </Section>
          )}

          {/* Annexes */}
          {protocol.annexes.descriptions.some((d) => d.trim()) && (
            <Section title="12. Annexes">
              <ol className="space-y-2">
                {protocol.annexes.descriptions.filter(d => d.trim()).map((desc, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="font-bold text-[#1e3a5f]">{String.fromCharCode(65 + i)}.</span>
                    <span className="whitespace-pre-wrap">{desc}</span>
                  </li>
                ))}
              </ol>
            </Section>
          )}

        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 px-8 py-4 text-xs text-gray-400 flex justify-between rounded-b-2xl print:rounded-none">
          <span>ProtoRecherche — Protocole de recherche scientifique</span>
          <span>Généré le {format(new Date(), 'dd/MM/yyyy à HH:mm', { locale: fr })}</span>
        </div>
      </div>

      <style>{`
        @media print {
          body { background: white !important; }
          .no-print { display: none !important; }
          header { display: none !important; }
          main { padding: 0 !important; max-width: 100% !important; }
          #protocol-document { box-shadow: none !important; border: none !important; }
        }
      `}</style>
    </div>
  );
}
