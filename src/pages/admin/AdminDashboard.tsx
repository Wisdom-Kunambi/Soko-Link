
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Building2, DollarSign, TrendingUp, CreditCard, Activity, Shield, Headphones } from "lucide-react";

const AdminDashboard = () => {
  const platformStats = [
    { title: "Total Merchants", value: "2,547", icon: Building2, change: "+12%", color: "text-blue-600" },
    { title: "Active Customers", value: "125,430", icon: Users, change: "+8%", color: "text-green-600" },
    { title: "Platform Revenue", value: "TSh 450.2M", icon: DollarSign, change: "+15%", color: "text-purple-600" },
    { title: "Growth Rate", value: "23.5%", icon: TrendingUp, change: "+3%", color: "text-orange-600" },
  ];

  const operationalMetrics = [
    { title: "Transactions Today", value: "45,234", icon: CreditCard, status: "processing" },
    { title: "System Uptime", value: "99.9%", icon: Activity, status: "healthy" },
    { title: "Compliance Score", value: "98.5%", icon: Shield, status: "compliant" },
    { title: "Support Tickets", value: "127", icon: Headphones, status: "pending" },
  ];

  const recentActivity = [
    "New merchant onboarded: Mama Ntilie's Electronics",
    "Compliance alert: KYC verification pending for 23 merchants",
    "Payment gateway maintenance completed",
    "Banking partner integration: CRDB Bank API updated",
    "Telco partner revenue: M-Pesa integration TSh 12.5M today"
  ];

  const topPerformingMerchants = [
    { name: "Ulonda's Fashion", category: "Clothing & Accessories", revenue: "TSh 2.1M", growth: "+18%" },
    { name: "Tech Solutions Hub", category: "Electronics", revenue: "TSh 1.8M", growth: "+24%" },
    { name: "Fresh Foods Market", category: "Food & Beverages", revenue: "TSh 1.5M", growth: "+12%" },
    { name: "Home & Garden Plus", category: "Home Goods", revenue: "TSh 1.3M", growth: "+16%" },
    { name: "Beauty Corner", category: "Health & Beauty", revenue: "TSh 1.1M", growth: "+21%" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Platform Overview</h1>
        <p className="text-muted-foreground">
          Executive dashboard for Soko Link platform management
        </p>
      </div>

      {/* Platform-wide KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {platformStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">{stat.change}</span> from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Operational Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Operational Metrics</CardTitle>
          <CardDescription>Real-time platform health indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {operationalMetrics.map((metric) => (
              <div key={metric.title} className="flex items-center space-x-3 p-3 border rounded-lg">
                <metric.icon className="h-5 w-5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="font-medium">{metric.value}</p>
                  <p className="text-sm text-muted-foreground">{metric.title}</p>
                </div>
                <div className={`w-2 h-2 rounded-full ${
                  metric.status === 'healthy' ? 'bg-green-500' :
                  metric.status === 'processing' ? 'bg-blue-500' :
                  metric.status === 'compliant' ? 'bg-green-500' :
                  'bg-yellow-500'
                }`} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Performing Merchants */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Merchants</CardTitle>
            <CardDescription>Highest revenue generators this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topPerformingMerchants.map((merchant, i) => (
                <div key={i} className="flex justify-between items-center p-3 border rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{merchant.name}</p>
                    <p className="text-sm text-muted-foreground">{merchant.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{merchant.revenue}</p>
                    <p className="text-sm text-green-600">{merchant.growth}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Platform Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Platform Activity</CardTitle>
            <CardDescription>Latest system-wide events and updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-start space-x-3 p-3 border rounded-lg">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
                  <div className="flex-1">
                    <p className="text-sm">{activity}</p>
                    <p className="text-xs text-muted-foreground">
                      {i === 0 ? "2 minutes ago" : 
                       i === 1 ? "15 minutes ago" : 
                       i === 2 ? "1 hour ago" : 
                       i === 3 ? "3 hours ago" : "5 hours ago"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
