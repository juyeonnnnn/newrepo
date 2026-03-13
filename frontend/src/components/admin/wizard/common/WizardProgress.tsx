'use client';

interface WizardProgressProps {
  currentStep: number;
  totalSteps: number;
}

export default function WizardProgress({ currentStep, totalSteps }: WizardProgressProps) {
  const steps = Array.from({ length: totalSteps }, (_, i) => i + 1);

  return (
    <div className="bg-primary-red py-4 flex items-center justify-center gap-4 shrink-0">
      {steps.map((step) => (
            <div 
              key={step}
          className={`w-2 h-2 rounded-full transition-all duration-300 ${
            currentStep === step ? "bg-yellow-400 scale-125 shadow-[0_0_8px_rgba(250,204,21,0.6)]" : "bg-white/30"
              }`}
            />
      ))}
    </div>
  );
}
