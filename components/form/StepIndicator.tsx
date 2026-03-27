'use client';
import { STEPS } from '@/lib/types';

interface StepIndicatorProps {
  currentStep: number;
  onGoToStep: (step: number) => void;
}

export default function StepIndicator({ currentStep, onGoToStep }: StepIndicatorProps) {
  const progress = Math.round(((currentStep - 1) / (STEPS.length - 1)) * 100);

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-4 mb-6">
      {/* Progress bar */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-gray-700">
          Étape {currentStep} sur {STEPS.length} — {STEPS[currentStep - 1].label}
        </span>
        <span className="text-sm text-gray-400">{progress}%</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
        <div
          className="bg-[#1e3a5f] h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Step dots — scrollable on mobile */}
      <div className="flex gap-1 overflow-x-auto pb-1">
        {STEPS.map((step) => {
          const done = step.id < currentStep;
          const active = step.id === currentStep;
          return (
            <button
              key={step.id}
              onClick={() => onGoToStep(step.id)}
              title={step.label}
              className={`flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full text-xs font-semibold transition-all
                ${active ? 'bg-[#1e3a5f] text-white shadow' : done ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
            >
              {done ? '✓' : step.id}
            </button>
          );
        })}
      </div>
    </div>
  );
}
