'use client';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { TemplateType } from '@/lib/types';
import { useProtocol } from '@/hooks/useProtocol';
import StepIndicator from '@/components/form/StepIndicator';
import FormNavigation from '@/components/form/FormNavigation';
import Step01_InfosGenerales from '@/components/form/steps/Step01_InfosGenerales';
import Step02_Resume from '@/components/form/steps/Step02_Resume';
import Step03_Introduction from '@/components/form/steps/Step03_Introduction';
import Step04_Objectifs from '@/components/form/steps/Step04_Objectifs';
import Step05_Hypotheses from '@/components/form/steps/Step05_Hypotheses';
import Step06_Methodologie from '@/components/form/steps/Step06_Methodologie';
import Step07_Analyse from '@/components/form/steps/Step07_Analyse';
import Step08_Ethique from '@/components/form/steps/Step08_Ethique';
import Step09_Budget from '@/components/form/steps/Step09_Budget';
import Step10_Calendrier from '@/components/form/steps/Step10_Calendrier';
import Step11_Bibliographie from '@/components/form/steps/Step11_Bibliographie';
import Step12_Annexes from '@/components/form/steps/Step12_Annexes';

function ProtocolFormInner() {
  const searchParams = useSearchParams();
  const templateParam = searchParams.get('template') as TemplateType | null;
  const { protocol, update, save, isSaving, currentStep, goToStep, nextStep, prevStep } = useProtocol(
    undefined,
    templateParam ?? 'custom'
  );

  if (!protocol) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-gray-400">Chargement...</div>
      </div>
    );
  }

  function renderStep() {
    if (!protocol) return null;
    switch (currentStep) {
      case 1: return <Step01_InfosGenerales data={protocol.infosGenerales} onChange={(v) => update('infosGenerales', v)} />;
      case 2: return <Step02_Resume data={protocol.resume} onChange={(v) => update('resume', v)} />;
      case 3: return <Step03_Introduction data={protocol.introduction} onChange={(v) => update('introduction', v)} />;
      case 4: return <Step04_Objectifs data={protocol.objectifs} onChange={(v) => update('objectifs', v)} />;
      case 5: return <Step05_Hypotheses data={protocol.hypotheses} onChange={(v) => update('hypotheses', v)} />;
      case 6: return <Step06_Methodologie data={protocol.methodologie} onChange={(v) => update('methodologie', v)} />;
      case 7: return <Step07_Analyse data={protocol.analyse} onChange={(v) => update('analyse', v)} />;
      case 8: return <Step08_Ethique data={protocol.ethique} onChange={(v) => update('ethique', v)} />;
      case 9: return <Step09_Budget data={protocol.budget} onChange={(v) => update('budget', v)} />;
      case 10: return <Step10_Calendrier data={protocol.calendrier} onChange={(v) => update('calendrier', v)} />;
      case 11: return <Step11_Bibliographie data={protocol.bibliographie} onChange={(v) => update('bibliographie', v)} />;
      case 12: return <Step12_Annexes data={protocol.annexes} onChange={(v) => update('annexes', v)} />;
      default: return null;
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6 text-sm text-gray-500">
        <a href="/" className="hover:text-[#1e3a5f] transition-colors">Accueil</a>
        <span>/</span>
        <a href="/nouveau" className="hover:text-[#1e3a5f] transition-colors">Nouveau</a>
        <span>/</span>
        <span className="text-gray-800 font-medium truncate">
          {protocol.infosGenerales.titre || 'Nouveau protocole'}
        </span>
      </div>

      <StepIndicator currentStep={currentStep} onGoToStep={goToStep} />

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
        {renderStep()}
        <FormNavigation
          currentStep={currentStep}
          totalSteps={12}
          onPrev={prevStep}
          onNext={nextStep}
          onSave={save}
          isSaving={isSaving}
          protocolId={protocol.id}
        />
      </div>
    </div>
  );
}

export default function NouveauProtocolePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center py-20 text-gray-400">Chargement...</div>}>
      <ProtocolFormInner />
    </Suspense>
  );
}
