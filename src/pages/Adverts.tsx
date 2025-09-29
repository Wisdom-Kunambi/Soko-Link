
import { useState } from "react";
import AdvertsHeader from "@/components/adverts/AdvertsHeader";
import AdvertisingChannelCard from "@/components/adverts/AdvertisingChannelCard";
import ConsultationSection from "@/components/adverts/ConsultationSection";
import SocialMediaCampaignBuilder from "@/components/SocialMediaCampaignBuilder";
import BlogGoogleModal from "@/components/adverts/BlogGoogleModal";
import SokoLinkModal from "@/components/adverts/SokoLinkModal";
import { useAdvertisingChannels } from "@/hooks/useAdvertisingChannels";

const Adverts = () => {
  const [expandedBlock, setExpandedBlock] = useState<string | null>(null);
  const [showSocialCampaignBuilder, setShowSocialCampaignBuilder] = useState(false);
  const [showBlogGoogleModal, setShowBlogGoogleModal] = useState(false);
  const [showSokoLinkModal, setShowSokoLinkModal] = useState(false);
  const { advertisingChannels } = useAdvertisingChannels();

  const toggleBlock = (blockId: string) => {
    setExpandedBlock(expandedBlock === blockId ? null : blockId);
  };

  const handleLearnMore = (channelId: string) => {
    if (channelId === "social-media") {
      setShowSocialCampaignBuilder(true);
    } else if (channelId === "blog-google") {
      setShowBlogGoogleModal(true);
    } else if (channelId === "soko-link") {
      setShowSokoLinkModal(true);
    } else {
      toggleBlock(channelId);
    }
  };

  const handleCreateCampaign = (channelId: string) => {
    if (channelId === "social-media") {
      setShowSocialCampaignBuilder(true);
    } else if (channelId === "blog-google") {
      setShowBlogGoogleModal(true);
    } else if (channelId === "soko-link") {
      setShowSokoLinkModal(true);
    } else {
      console.log(`Creating ${channelId} campaign`);
    }
  };

  return (
    <div className="space-y-6">
      <AdvertsHeader 
        channels={advertisingChannels}
        onCreateCampaign={handleCreateCampaign}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {advertisingChannels.map((channel) => (
          <AdvertisingChannelCard
            key={channel.id}
            channel={channel}
            isExpanded={expandedBlock === channel.id}
            onLearnMore={handleLearnMore}
          />
        ))}
      </div>

      <SocialMediaCampaignBuilder 
        isOpen={showSocialCampaignBuilder}
        onClose={() => setShowSocialCampaignBuilder(false)}
      />

      <BlogGoogleModal
        isOpen={showBlogGoogleModal}
        onClose={() => setShowBlogGoogleModal(false)}
      />

      <SokoLinkModal
        isOpen={showSokoLinkModal}
        onClose={() => setShowSokoLinkModal(false)}
      />

      <ConsultationSection />
    </div>
  );
};

export default Adverts;
