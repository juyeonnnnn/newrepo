'use client';

interface WizardFooterProps {
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onBack: () => void;
  onSaveDraft: () => void;
  isNextDisabled?: boolean;
  isEdit?: boolean;
}

export default function WizardFooter({ currentStep, totalSteps, onNext, onBack, onSaveDraft, isNextDisabled = false, isEdit = false }: WizardFooterProps) {
  return (
    <div className="px-6 lg:px-8 pb-5 pt-3 shrink-0">
      <div className="flex gap-4 items-center justify-center mb-4">
        {currentStep > 1 && (
          <button
            onClick={onBack}
            className="flex-1 max-w-[140px] border-2 border-gray-200 text-gray-500 font-bold py-3.5 rounded-2xl text-sm hover:bg-gray-50 hover:border-gray-300 transition-all font-sora active:scale-95"
          >
            Back
          </button>
        )}
        <button
          onClick={onNext}
          disabled={isNextDisabled}
          className={`flex-[2] md:flex-none md:w-3/4 max-w-lg font-bold py-4 rounded-2xl flex items-center justify-center text-base transition-all shadow-md font-sora ${
            isNextDisabled 
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none' 
              : 'bg-[#7D9D74] text-white hover:opacity-95 active:scale-[0.98]'
          }`}
        >
          {currentStep === totalSteps ? (isEdit ? "Update Record" : "Submit") : "Next"}
        </button>
      </div>
      <div className="flex justify-center">
        <button
          onClick={onSaveDraft}
          className="text-gray-400 text-xs font-bold hover:text-primary-red transition underline underline-offset-4 font-poppins"
        >
          Save as Draft & exit
        </button>
      </div>
    </div>
  );
}
