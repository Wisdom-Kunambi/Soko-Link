
import React from "react";
import { Calendar } from "lucide-react";
import MetricsCards from "./MetricsCards";
import RecentActivities from "./RecentActivities";
import SalesChart from "./SalesChart";
import TopInfluencersChart from "./TopInfluencersChart";
import TopProductsChart from "./TopProductsChart";

const AffiliateOverview = () => {
  return (
    <div className="space-y-6">
      {/* Date Filter */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>Last week: April 13 - April 19, 2025</span>
        </div>
      </div>

      {/* Metrics Cards */}
      <MetricsCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <RecentActivities />

        {/* Sales Overview Chart */}
        <SalesChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Influencers */}
        <TopInfluencersChart />

        {/* Top Products */}
        <TopProductsChart />
      </div>
    </div>
  );
};

export default AffiliateOverview;
