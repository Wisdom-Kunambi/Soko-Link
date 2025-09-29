
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus } from "lucide-react";

interface AdvertisingChannel {
  id: string;
  title: string;
  icon: any;
}

interface AdvertsHeaderProps {
  channels: AdvertisingChannel[];
  onCreateCampaign: (channelId: string) => void;
}

const AdvertsHeader = ({ channels, onCreateCampaign }: AdvertsHeaderProps) => {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Advertise Your Business</h1>
        <p className="text-gray-600 mt-2">Choose the right advertising channels to grow your store</p>
      </div>
      
      <Dialog>
        <DialogTrigger asChild>
          <Button className="bg-green-600 hover:bg-green-700 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Create New Campaign
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Campaign</DialogTitle>
            <DialogDescription>
              Choose an advertising channel to create your campaign.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            {channels.map((channel) => (
              <Button
                key={channel.id}
                variant="outline"
                className="w-full justify-start"
                onClick={() => onCreateCampaign(channel.id)}
              >
                <channel.icon className="w-4 h-4 mr-2" />
                {channel.title}
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdvertsHeader;
