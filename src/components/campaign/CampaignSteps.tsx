
import { Badge } from "@/components/ui/badge";

interface Step {
  number: number;
  title: string;
  description: string;
}

interface CampaignStepsProps {
  steps: Step[];
  currentStep: number;
}

const CampaignSteps = ({ steps, currentStep }: CampaignStepsProps) => {
  return (
    <div className="flex justify-between mb-6">
      {steps.map((step) => (
        <div key={step.number} className="flex flex-col items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
            currentStep === step.number 
              ? 'bg-blue-600 text-white' 
              : currentStep > step.number 
                ? 'bg-green-600 text-white' 
                : 'bg-gray-200 text-gray-600'
          }`}>
            {step.number}
          </div>
          <span className="text-xs mt-1 text-center">{step.title}</span>
        </div>
      ))}
    </div>
  );
};

export default CampaignSteps;
