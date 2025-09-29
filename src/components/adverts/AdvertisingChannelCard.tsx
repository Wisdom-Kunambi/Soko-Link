
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface AdvertisingChannel {
  id: string;
  title: string;
  subtext: string;
  icon: LucideIcon;
  logos: LucideIcon[];
  color: string;
  details: {
    description: string;
    features: string[];
    pricing: string;
    setup: string;
  };
}

interface AdvertisingChannelCardProps {
  channel: AdvertisingChannel;
  isExpanded: boolean;
  onLearnMore: (channelId: string) => void;
}

const AdvertisingChannelCard = ({ channel, isExpanded, onLearnMore }: AdvertisingChannelCardProps) => {
  return (
    <div className="space-y-4">
      <Card className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105">
        <CardHeader className="pb-4">
          <div className={`w-12 h-12 rounded-lg ${channel.color} flex items-center justify-center mb-4`}>
            <channel.icon className="w-6 h-6 text-white" />
          </div>
          <CardTitle className="text-xl">{channel.title}</CardTitle>
          <CardDescription className="text-gray-600">
            {channel.subtext}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="pt-0">
          <div className="flex items-center gap-2 mb-4">
            {channel.logos.map((Logo, index) => (
              <div key={index} className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                <Logo className="w-4 h-4 text-gray-600" />
              </div>
            ))}
          </div>
          
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => onLearnMore(channel.id)}
          >
            Learn More
          </Button>
        </CardContent>
      </Card>

      {isExpanded && channel.id !== "social-media" && (
        <Card className="animate-fade-in border-l-4 border-l-green-500">
          <CardHeader>
            <CardTitle className="text-lg">How it works</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-700">{channel.details.description}</p>
            
            <div>
              <h4 className="font-semibold mb-2">Key Features:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                {channel.details.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t">
              <div>
                <Badge variant="secondary">{channel.details.pricing}</Badge>
              </div>
              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                Get Started
              </Button>
            </div>
            
            <p className="text-xs text-gray-500 mt-2">
              {channel.details.setup}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AdvertisingChannelCard;
