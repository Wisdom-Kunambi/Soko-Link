
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { topInfluencers, type Influencer } from "@/data/affiliateData";

interface AffiliateInfluencersProps {
  className?: string;
}

interface InfluencerCardProps {
  influencer: Influencer;
  index: number;
}

const InfluencerCard: React.FC<InfluencerCardProps> = ({ influencer, index }) => (
  <Card key={index}>
    <CardHeader>
      <CardTitle className="text-lg">{influencer.name}</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-sm text-gray-600">Total Sales:</span>
          <span className="font-semibold">{influencer.sales}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-gray-600">Commission:</span>
          <span className="font-semibold">Tsh. {(influencer.sales * 1000).toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-gray-600">Status:</span>
          <Badge className="bg-green-100 text-green-800">Active</Badge>
        </div>
      </div>
      <Button variant="outline" className="w-full mt-4">
        View Details
      </Button>
    </CardContent>
  </Card>
);

const AffiliateInfluencers: React.FC<AffiliateInfluencersProps> = ({ className }) => {
  return (
    <div className={`space-y-6 ${className || ""}`}>
      <div>
        <h2 className="text-xl font-semibold">Influencer Management</h2>
        <p className="text-gray-600">Manage your affiliate influencers and their performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topInfluencers.map((influencer, index) => (
          <InfluencerCard key={index} influencer={influencer} index={index} />
        ))}
      </div>
    </div>
  );
};

export default AffiliateInfluencers;
