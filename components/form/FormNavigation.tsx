'use client';

interface FormNavigationProps {
  currentStep: number;
  totalSteps: number;
  onPrev: () => void;
  onNext: () => void;
  onSave: () => void;
  isSaving: boolean;
  protocolId?: string;
}

export default function FormNavigation({
  currentStep,
  totalSteps,
  onPrev,
  onNext,
  onSave,
  isSaving,
  protocolId,
}: FormNavigationProps) {
  const isFirst = currentStep === 1;
  const isLast = currentStep === totalSteps;

  return (
    <div className="flex items-center justify-between mt-8 pt-5 border-t border-gray-100">
      <button
        onClick={onPrev}
        disabled={isFirst}
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-600 bg-gray-100 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors font-medium text-sm"
      >
        ← Précédent
      </button>

      <div className="flex items-center gap-3">
        <button
          onClick={onSave}
          disabled={isSaving}
          className="px-4 py-2 rounded-lg text-[#1e3a5f] bg-blue-50 hover:bg-blue-100 border border-blue-200 font-medium text-sm transition-colors"
        >
          {isSaving ? 'Sauvegardé ✓' : 'Sauvegarder'}
        </button>

        {isLast ? (
          <a
            href={protocolId ? `/protocole/${protocolId}/apercu` : '#'}
            onClick={onSave}
            className="flex items-center gap-2 px-5 py-2 rounded-lg text-white bg-green-600 hover:bg-green-700 font-medium text-sm transition-colors"
          >
            Aperçu & Export PDF →
          </a>
        ) : (
          <button
            onClick={onNext}
            className="flex items-center gap-2 px-5 py-2 rounded-lg text-white bg-[#1e3a5f] hover:bg-[#152c4a] font-medium text-sm transition-colors"
          >
            Suivant →
          </button>
        )}
      </div>
    </div>
  );
}
