
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface CampaignNavigationProps {
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onPrevious: () => void;
  onLaunch: () => void;
}

const CampaignNavigation = ({ currentStep, totalSteps, onNext, onPrevious, onLaunch }: CampaignNavigationProps) => {
  return (
    <div className="flex justify-between pt-4 border-t">
      <Button
        variant="outline"
        onClick={onPrevious}
        disabled={currentStep === 1}
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Previous
      </Button>

      {currentStep === totalSteps ? (
        <Button 
          className="bg-green-600 hover:bg-green-700"
          onClick={onLaunch}
        >
          Launch Campaign
        </Button>
      ) : (
        <Button onClick={onNext}>
          Save & Continue
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      )}
    </div>
  );
};

export default CampaignNavigation;
