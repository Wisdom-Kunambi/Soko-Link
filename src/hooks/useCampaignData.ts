
import { useState } from "react";

interface CampaignData {
  businessName: string;
  campaignName: string;
  cta: string;
  destinationLink: string;
  package: string;
  location: string;
  radius: string;
  gender: string;
  ageRange: string;
  interests: string[];
  platforms: string[];
  selectedPosts: string[];
  budget: string;
  duration: string;
}

export const useCampaignData = () => {
  const [campaignData, setCampaignData] = useState<CampaignData>({
    businessName: "",
    campaignName: "",
    cta: "Learn More",
    destinationLink: "",
    package: "basic",
    location: "",
    radius: "10",
    gender: "all",
    ageRange: "25-54",
    interests: [],
    platforms: [],
    selectedPosts: [],
    budget: "50",
    duration: "7"
  });

  const handleInputChange = (field: string, value: string | string[]) => {
    setCampaignData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return { campaignData, handleInputChange };
};
