
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, Users, DollarSign } from "lucide-react";

const AdminReports = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Platform Reports</h1>
        <p className="text-muted-foreground">
          Comprehensive insights into platform performance
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Sales Volume
            </CardTitle>
            <CardDescription>Monthly sales across all stores</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">TSh 124.5M</div>
            <p className="text-sm text-muted-foreground mt-2">
              +23% increase from last month
            </p>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Food & Beverages</span>
                <span>TSh 45.2M</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Electronics</span>
                <span>TSh 38.1M</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Fashion</span>
                <span>TSh 25.7M</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              User Growth
            </CardTitle>
            <CardDescription>New registrations and active users</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600">2,547</div>
            <p className="text-sm text-muted-foreground mt-2">
              Total registered users
            </p>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Active this month</span>
                <span>1,892</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>New this month</span>
                <span>234</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Retention rate</span>
                <span>74.3%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Revenue Analysis
            </CardTitle>
            <CardDescription>Platform commission and fees</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600">TSh 6.2M</div>
            <p className="text-sm text-muted-foreground mt-2">
              Monthly platform revenue
            </p>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Transaction fees</span>
                <span>TSh 4.1M</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Subscription fees</span>
                <span>TSh 1.8M</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Marketing services</span>
                <span>TSh 0.3M</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Marketplace Health
            </CardTitle>
            <CardDescription>Key performance indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Average Order Value</span>
                  <span>TSh 18,500</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Customer Satisfaction</span>
                  <span>4.6/5.0</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Debt Recovery Rate</span>
                  <span>68.2%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '68%' }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminReports;
