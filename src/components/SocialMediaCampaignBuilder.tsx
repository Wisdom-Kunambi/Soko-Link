
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import CampaignSteps from "@/components/campaign/CampaignSteps";
import CampaignNavigation from "@/components/campaign/CampaignNavigation";
import { useCampaignSteps } from "@/hooks/useCampaignSteps";
import { useCampaignData } from "@/hooks/useCampaignData";

interface SocialMediaCampaignBuilderProps {
  isOpen: boolean;
  onClose: () => void;
}

const SocialMediaCampaignBuilder = ({ isOpen, onClose }: SocialMediaCampaignBuilderProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const { campaignData, handleInputChange } = useCampaignData();
  const { steps, renderStepContent } = useCampaignSteps(campaignData, handleInputChange);

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleLaunch = () => {
    console.log("Launching campaign:", campaignData);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Social Media Campaign Builder</DialogTitle>
          <DialogDescription>
            Create targeted ads for Instagram and Facebook
          </DialogDescription>
        </DialogHeader>

        <CampaignSteps steps={steps} currentStep={currentStep} />

        <div className="min-h-[400px]">
          {renderStepContent(currentStep)}
        </div>

        <CampaignNavigation
          currentStep={currentStep}
          totalSteps={5}
          onNext={handleNext}
          onPrevious={handlePrevious}
          onLaunch={handleLaunch}
        />
      </DialogContent>
    </Dialog>
  );
};

export default SocialMediaCampaignBuilder;
