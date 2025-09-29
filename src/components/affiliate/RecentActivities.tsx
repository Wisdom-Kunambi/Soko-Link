
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { recentActivities, getActivityIcon } from "@/data/affiliateData";

const RecentActivities = () => {
  return (
    <Card className="lg:col-span-1">
      <CardHeader>
        <CardTitle>Recent Activities</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentActivities.map((activity, index) => {
          const { IconComponent, iconColor } = getActivityIcon(activity.icon, activity.type);
          return (
            <div key={index} className="flex items-start gap-3">
              <IconComponent className={`w-5 h-5 ${iconColor}`} />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm">{activity.title}</p>
                <p className="text-xs text-gray-500">{activity.description}</p>
                <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default RecentActivities;
