
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import AffiliateOverview from "@/components/affiliate/AffiliateOverview";
import AffiliateProducts from "@/components/affiliate/AffiliateProducts";
import AffiliateInfluencers from "@/components/affiliate/AffiliateInfluencers";

const Affiliate = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Affiliate Program</h1>
          <p className="text-gray-600">Manage your affiliate products and track performance</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add New Product
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="influencers">Influencers</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <AffiliateOverview />
        </TabsContent>

        <TabsContent value="products">
          <AffiliateProducts />
        </TabsContent>

        <TabsContent value="influencers">
          <AffiliateInfluencers />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Affiliate;
