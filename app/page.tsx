'use client';
import { useEffect, useState } from 'react';
import { getAllProtocols, deleteProtocol } from '@/lib/storage';
import { Protocol } from '@/lib/types';
import { TEMPLATE_INFO } from '@/lib/templates';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function Dashboard() {
  const [protocols, setProtocols] = useState<Protocol[]>([]);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  useEffect(() => {
    setProtocols(getAllProtocols().sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()));
  }, []);

  function handleDelete(id: string) {
    deleteProtocol(id);
    setProtocols((prev) => prev.filter((p) => p.id !== id));
    setConfirmDelete(null);
  }

  function getTemplateInfo(type: string) {
    return TEMPLATE_INFO.find((t) => t.id === type) ?? TEMPLATE_INFO[3];
  }

  return (
    <div>
      {/* Hero */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1e3a5f] mb-2">Mes protocoles de recherche</h1>
        <p className="text-gray-500">Rédigez, gérez et exportez vos protocoles scientifiques.</p>
      </div>

      {/* Stats */}
      {protocols.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {TEMPLATE_INFO.slice(0, 3).map((t) => {
            const count = protocols.filter((p) => p.template === t.id).length;
            return (
              <div key={t.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center">
                <div className="text-2xl mb-1">{t.icon}</div>
                <div className="text-2xl font-bold text-[#1e3a5f]">{count}</div>
                <div className="text-xs text-gray-500">{t.label}</div>
              </div>
            );
          })}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center">
            <div className="text-2xl mb-1">📋</div>
            <div className="text-2xl font-bold text-[#1e3a5f]">{protocols.length}</div>
            <div className="text-xs text-gray-500">Total</div>
          </div>
        </div>
      )}

      {/* List or Empty State */}
      {protocols.length === 0 ? (
        <div className="bg-white rounded-2xl border-2 border-dashed border-gray-200 p-16 text-center">
          <div className="text-6xl mb-4">📄</div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Aucun protocole pour l&apos;instant</h2>
          <p className="text-gray-400 mb-6">Créez votre premier protocole de recherche en quelques minutes.</p>
          <a
            href="/nouveau"
            className="inline-block bg-[#1e3a5f] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#152c4a] transition-colors"
          >
            Créer mon premier protocole
          </a>
        </div>
      ) : (
        <div className="grid gap-4">
          {protocols.map((protocol) => {
            const info = getTemplateInfo(protocol.template);
            const titre = protocol.infosGenerales.titre || 'Protocole sans titre';
            return (
              <div key={protocol.id} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-5 flex items-start gap-4">
                <div className="text-3xl flex-shrink-0 mt-1">{info.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-semibold text-gray-900 text-lg leading-tight truncate">{titre}</h2>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">{info.label}</span>
                        {protocol.infosGenerales.institution && (
                          <span className="text-xs text-gray-400">{protocol.infosGenerales.institution}</span>
                        )}
                      </div>
                    </div>
                    <div className="text-xs text-gray-400 flex-shrink-0">
                      Modifié le {format(new Date(protocol.updatedAt), 'dd MMM yyyy', { locale: fr })}
                    </div>
                  </div>
                  {protocol.infosGenerales.chercheurPrincipal && (
                    <div className="text-sm text-gray-500 mt-1">
                      Chercheur principal : {protocol.infosGenerales.chercheurPrincipal}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <a
                    href={`/protocole/${protocol.id}/apercu`}
                    className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg transition-colors font-medium"
                  >
                    Aperçu / PDF
                  </a>
                  <a
                    href={`/protocole/${protocol.id}`}
                    className="text-sm bg-[#1e3a5f] hover:bg-[#152c4a] text-white px-3 py-1.5 rounded-lg transition-colors font-medium"
                  >
                    Éditer
                  </a>
                  <button
                    onClick={() => setConfirmDelete(protocol.id)}
                    className="text-sm bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-lg transition-colors font-medium"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Confirm Delete Modal */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Supprimer ce protocole ?</h3>
            <p className="text-gray-500 text-sm mb-5">Cette action est irréversible. Le protocole sera définitivement supprimé.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg font-medium transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={() => handleDelete(confirmDelete)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-medium transition-colors"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
