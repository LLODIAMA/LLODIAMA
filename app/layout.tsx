import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ProtoRecherche — Rédaction de Protocoles',
  description: "Application de rédaction guidée de protocoles de recherche scientifique.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen">
        <header className="bg-[#1e3a5f] text-white shadow-md no-print">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <a href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-400 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow">
                P
              </div>
              <div>
                <div className="font-semibold text-base leading-tight">ProtoRecherche</div>
                <div className="text-blue-200 text-xs">Rédaction de protocoles scientifiques</div>
              </div>
            </a>
            <a
              href="/nouveau"
              className="bg-blue-500 hover:bg-blue-400 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              + Nouveau protocole
            </a>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
