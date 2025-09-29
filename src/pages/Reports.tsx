import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import { CalendarIcon, Download, Eye, ShoppingCart, MousePointer, TrendingUp, Share2, Search, Badge, DollarSign, Users, Target } from "lucide-react";

const salesData = [
  { period: "Week 1", sales: 4000, expenses: 2400, profit: 1600 },
  { period: "Week 2", sales: 3000, expenses: 1398, profit: 1602 },
  { period: "Week 3", sales: 2000, expenses: 9800, profit: -7800 },
  { period: "Week 4", sales: 2780, expenses: 3908, profit: -1128 },
];

const inventoryData = [
  { category: "Electronics", stock: 45, value: 15000 },
  { category: "Clothing", stock: 23, value: 8000 },
  { category: "Home", stock: 67, value: 12000 },
  { category: "Books", stock: 12, value: 3000 },
];

const debtData = [
  { name: "Outstanding", value: 8500, color: "#8884d8" },
  { name: "Collected", value: 15000, color: "#82ca9d" },
  { name: "Overdue", value: 2500, color: "#ffc658" },
];

const creditScoreData = [
  { month: "Jan", score: 720 },
  { month: "Feb", score: 735 },
  { month: "Mar", score: 728 },
  { month: "Apr", score: 742 },
  { month: "May", score: 750 },
  { month: "Jun", score: 758 },
];

const onlinePerformanceData = [
  { period: "Week 1", visits: 1250, impressions: 3400, cartAdds: 180, purchases: 45 },
  { period: "Week 2", visits: 1380, impressions: 3800, cartAdds: 220, purchases: 62 },
  { period: "Week 3", visits: 1150, impressions: 3200, cartAdds: 165, purchases: 38 },
  { period: "Week 4", visits: 1520, impressions: 4100, cartAdds: 285, purchases: 78 },
];

const topProductsData = [
  { product: "Smartphone Case", clicks: 450, purchases: 28, revenue: 42000 },
  { product: "Wireless Headphones", clicks: 380, purchases: 22, revenue: 88000 },
  { product: "Power Bank", clicks: 320, purchases: 18, revenue: 36000 },
  { product: "Screen Protector", clicks: 280, purchases: 15, revenue: 15000 },
  { product: "Phone Charger", clicks: 240, purchases: 12, revenue: 24000 },
];

const trafficSourcesData = [
  { name: "Social Media", value: 35, color: "#8884d8" },
  { name: "Direct", value: 28, color: "#82ca9d" },
  { name: "SMS Campaign", value: 20, color: "#ffc658" },
  { name: "WhatsApp Share", value: 12, color: "#ff7300" },
  { name: "Other", value: 5, color: "#0088fe" },
];

const conversionData = [
  { month: "Jan", rate: 3.2 },
  { month: "Feb", rate: 3.8 },
  { month: "Mar", rate: 3.1 },
  { month: "Apr", rate: 4.2 },
  { month: "May", rate: 4.8 },
  { month: "Jun", rate: 5.1 },
];

const campaignPerformanceData = [
  { period: "Week 1", socialMedia: 850, blogGoogle: 320, sokoLink: 1200, emailMarketing: 180 },
  { period: "Week 2", socialMedia: 920, blogGoogle: 380, sokoLink: 1350, emailMarketing: 220 },
  { period: "Week 3", socialMedia: 780, blogGoogle: 340, sokoLink: 1100, emailMarketing: 190 },
  { period: "Week 4", socialMedia: 1100, blogGoogle: 420, sokoLink: 1450, emailMarketing: 250 },
];

const campaignROIData = [
  { channel: "Social Media", spent: 15000, revenue: 42000, roi: 180 },
  { channel: "Blog & Google", spent: 25000, revenue: 55000, roi: 120 },
  { channel: "Soko Link", spent: 30000, revenue: 85000, roi: 183 },
  { channel: "Email Marketing", spent: 8000, revenue: 18000, roi: 125 },
];

const channelDistributionData = [
  { name: "Social Media", value: 28, color: "#8884d8", spending: 15000 },
  { name: "Blog & Google", value: 32, color: "#82ca9d", spending: 25000 },
  { name: "Soko Link", value: 38, color: "#ffc658", spending: 30000 },
  { name: "Email Marketing", value: 10, color: "#ff7300", spending: 8000 },
];

const campaignConversionData = [
  { month: "Jan", socialMedia: 3.2, blogGoogle: 2.8, sokoLink: 4.1, emailMarketing: 2.5 },
  { month: "Feb", socialMedia: 3.8, blogGoogle: 3.2, sokoLink: 4.5, emailMarketing: 2.8 },
  { month: "Mar", socialMedia: 3.1, blogGoogle: 2.9, sokoLink: 3.8, emailMarketing: 2.4 },
  { month: "Apr", socialMedia: 4.2, blogGoogle: 3.5, sokoLink: 4.8, emailMarketing: 3.1 },
  { month: "May", socialMedia: 4.8, blogGoogle: 3.8, sokoLink: 5.2, emailMarketing: 3.4 },
  { month: "Jun", socialMedia: 5.1, blogGoogle: 4.1, sokoLink: 5.5, emailMarketing: 3.6 },
];

const Reports = () => {
  const [timePeriod, setTimePeriod] = useState("monthly");

  const handleExport = (format: string) => {
    console.log(`Exporting data as ${format}`);
    // Export functionality would be implemented here
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">Analyze your business performance and trends</p>
        </div>
        
        <div className="flex gap-2">
          <Select value={timePeriod} onValueChange={setTimePeriod}>
            <SelectTrigger className="w-40">
              <CalendarIcon className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline" size="sm" onClick={() => handleExport('pdf')}>
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          
          <Button variant="outline" size="sm" onClick={() => handleExport('csv')}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="overview">Campaign Overview</TabsTrigger>
          <TabsTrigger value="sales">Sales Reports</TabsTrigger>
          <TabsTrigger value="inventory">Inventory Health</TabsTrigger>
          <TabsTrigger value="debt">Debt Tracking</TabsTrigger>
          <TabsTrigger value="credit">Credit Score</TabsTrigger>
          <TabsTrigger value="online">Online Performance</TabsTrigger>
          <TabsTrigger value="campaigns">Ad Campaigns</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Campaign Overview Key Metrics */}
          <div className="grid gap-4 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Campaigns</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">12</div>
                <p className="text-xs text-muted-foreground">4 active, 8 completed</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Investment</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">TSh 185,000</div>
                <p className="text-xs text-muted-foreground">Across all channels</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Campaign Revenue</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">TSh 420,000</div>
                <p className="text-xs text-muted-foreground">+127% ROI overall</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Reach</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">28,450</div>
                <p className="text-xs text-muted-foreground">Total impressions</p>
              </CardContent>
            </Card>
          </div>

          {/* Campaign Summary Cards */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Campaign Performance Summary</CardTitle>
                <CardDescription>Monthly performance across all channels</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={campaignPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="period" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="socialMedia" stroke="#8884d8" strokeWidth={2} name="Social Media" />
                    <Line type="monotone" dataKey="sokoLink" stroke="#ffc658" strokeWidth={2} name="Soko Link" />
                    <Line type="monotone" dataKey="blogGoogle" stroke="#82ca9d" strokeWidth={2} name="Blog & Google" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Channel Performance</CardTitle>
                <CardDescription>Revenue by advertising channel</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={campaignROIData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="channel" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Active Campaigns Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Active Campaigns</CardTitle>
              <CardDescription>Currently running advertising campaigns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div>
                      <h4 className="font-medium">Summer Electronics Sale</h4>
                      <p className="text-sm text-muted-foreground">Social Media • Started 3 days ago</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">TSh 15,000</p>
                    <p className="text-sm text-muted-foreground">Budget remaining</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div>
                      <h4 className="font-medium">Fashion Week Promotion</h4>
                      <p className="text-sm text-muted-foreground">Soko Link • Started 1 week ago</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">TSh 8,500</p>
                    <p className="text-sm text-muted-foreground">Budget remaining</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <div>
                      <h4 className="font-medium">Local Business Boost</h4>
                      <p className="text-sm text-muted-foreground">Blog & Google • Started 5 days ago</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">TSh 12,200</p>
                    <p className="text-sm text-muted-foreground">Budget remaining</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="grid gap-6 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Best Performing Channel</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <Badge className="w-8 h-8 text-indigo-500" />
                  <div>
                    <p className="font-bold">Soko Link</p>
                    <p className="text-sm text-muted-foreground">183% ROI</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Average Campaign Duration</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">14 days</div>
                <p className="text-sm text-muted-foreground">Optimal performance window</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Conversion Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.2%</div>
                <p className="text-sm text-muted-foreground">Above industry average</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sales" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Sales Performance</CardTitle>
                <CardDescription>Revenue and expenses over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="period" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="sales" stroke="#8884d8" strokeWidth={2} />
                    <Line type="monotone" dataKey="expenses" stroke="#82ca9d" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Profit Analysis</CardTitle>
                <CardDescription>Weekly profit/loss breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="period" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="profit" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Stock Levels by Category</CardTitle>
                <CardDescription>Current inventory status</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={inventoryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="stock" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Inventory Value</CardTitle>
                <CardDescription>Value distribution by category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={inventoryData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="debt" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Debt Overview</CardTitle>
                <CardDescription>Current debt status breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={debtData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {debtData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Debt Summary</CardTitle>
                <CardDescription>Key debt metrics</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {debtData.map((item) => (
                  <div key={item.name} className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{item.name}</span>
                    </div>
                    <span className="font-bold">${item.value.toLocaleString()}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="credit" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Credit Score Trends</CardTitle>
              <CardDescription>Your credit score changes over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={creditScoreData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[700, 800]} />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#8884d8" 
                    strokeWidth={3}
                    dot={{ fill: "#8884d8", strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="online" className="space-y-6">
          {/* Key Metrics Cards */}
          <div className="grid gap-4 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Store Visits</CardTitle>
                <Eye className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">5,300</div>
                <p className="text-xs text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Cart Additions</CardTitle>
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">850</div>
                <p className="text-xs text-muted-foreground">+8% from last month</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">5.1%</div>
                <p className="text-xs text-muted-foreground">+0.3% from last month</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Cart Abandonment</CardTitle>
                <MousePointer className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">72.8%</div>
                <p className="text-xs text-muted-foreground">-2.1% from last month</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Store Activity Overview</CardTitle>
                <CardDescription>Visits, impressions, and engagement over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={onlinePerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="period" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="visits" stroke="#8884d8" strokeWidth={2} name="Visits" />
                    <Line type="monotone" dataKey="impressions" stroke="#82ca9d" strokeWidth={2} name="Impressions" />
                    <Line type="monotone" dataKey="cartAdds" stroke="#ffc658" strokeWidth={2} name="Cart Adds" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Conversion Rate Trends</CardTitle>
                <CardDescription>Monthly conversion performance</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={conversionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="rate" 
                      stroke="#8884d8" 
                      strokeWidth={3}
                      dot={{ fill: "#8884d8", strokeWidth: 2, r: 6 }}
                      name="Conversion Rate (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Performing Products</CardTitle>
                <CardDescription>Product clicks and purchases comparison</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={topProductsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="product" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="clicks" fill="#8884d8" name="Clicks" />
                    <Bar dataKey="purchases" fill="#82ca9d" name="Purchases" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Traffic Sources</CardTitle>
                <CardDescription>Where your visitors are coming from</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={trafficSourcesData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {trafficSourcesData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {trafficSourcesData.map((item) => (
                    <div key={item.name} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span>{item.name}</span>
                      </div>
                      <span className="font-medium">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Product Performance Table */}
          <Card>
            <CardHeader>
              <CardTitle>Detailed Product Performance</CardTitle>
              <CardDescription>Complete breakdown of product metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Product</th>
                      <th className="text-right p-2">Page Clicks</th>
                      <th className="text-right p-2">Purchases</th>
                      <th className="text-right p-2">Conversion</th>
                      <th className="text-right p-2">Revenue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topProductsData.map((product, index) => (
                      <tr key={index} className="border-b">
                        <td className="p-2 font-medium">{product.product}</td>
                        <td className="p-2 text-right">{product.clicks}</td>
                        <td className="p-2 text-right">{product.purchases}</td>
                        <td className="p-2 text-right">
                          {((product.purchases / product.clicks) * 100).toFixed(1)}%
                        </td>
                        <td className="p-2 text-right">TSh {product.revenue.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="campaigns" className="space-y-6">
          {/* Campaign Performance Metrics */}
          <div className="grid gap-4 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Ad Spend</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">TSh 78,000</div>
                <p className="text-xs text-muted-foreground">+15% from last month</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Campaign Revenue</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">TSh 200,000</div>
                <p className="text-xs text-muted-foreground">+28% from last month</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Average ROI</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">156%</div>
                <p className="text-xs text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Campaigns</CardTitle>
                <Badge className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">7</div>
                <p className="text-xs text-muted-foreground">3 new this month</p>
              </CardContent>
            </Card>
          </div>

          {/* Campaign Performance Charts */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Campaign Performance Overview</CardTitle>
                <CardDescription>Weekly performance by advertising channel</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={campaignPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="period" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="socialMedia" stroke="#8884d8" strokeWidth={2} name="Social Media" />
                    <Line type="monotone" dataKey="blogGoogle" stroke="#82ca9d" strokeWidth={2} name="Blog & Google" />
                    <Line type="monotone" dataKey="sokoLink" stroke="#ffc658" strokeWidth={2} name="Soko Link" />
                    <Line type="monotone" dataKey="emailMarketing" stroke="#ff7300" strokeWidth={2} name="Email Marketing" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Campaign ROI Analysis</CardTitle>
                <CardDescription>Return on investment by channel</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={campaignROIData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="channel" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="roi" fill="#8884d8" name="ROI %" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Ad Spend Distribution</CardTitle>
                <CardDescription>Budget allocation across channels</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={channelDistributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {channelDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {channelDistributionData.map((item) => (
                    <div key={item.name} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span>{item.name}</span>
                      </div>
                      <span className="font-medium">TSh {item.spending.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Conversion Rate Trends by Channel</CardTitle>
                <CardDescription>Monthly conversion performance comparison</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={campaignConversionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="socialMedia" stroke="#8884d8" strokeWidth={2} name="Social Media" />
                    <Line type="monotone" dataKey="blogGoogle" stroke="#82ca9d" strokeWidth={2} name="Blog & Google" />
                    <Line type="monotone" dataKey="sokoLink" stroke="#ffc658" strokeWidth={2} name="Soko Link" />
                    <Line type="monotone" dataKey="emailMarketing" stroke="#ff7300" strokeWidth={2} name="Email Marketing" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Campaign Performance Table */}
          <Card>
            <CardHeader>
              <CardTitle>Detailed Campaign Analytics</CardTitle>
              <CardDescription>Complete breakdown of advertising channel performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-2">Channel</th>
                      <th className="text-right p-2">Ad Spend</th>
                      <th className="text-right p-2">Impressions</th>
                      <th className="text-right p-2">Clicks</th>
                      <th className="text-right p-2">Conversions</th>
                      <th className="text-right p-2">Revenue</th>
                      <th className="text-right p-2">ROI</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-2 font-medium flex items-center gap-2">
                        <Share2 className="w-4 h-4 text-pink-500" />
                        Social Media
                      </td>
                      <td className="p-2 text-right">TSh 15,000</td>
                      <td className="p-2 text-right">25,400</td>
                      <td className="p-2 text-right">1,270</td>
                      <td className="p-2 text-right">85</td>
                      <td className="p-2 text-right">TSh 42,000</td>
                      <td className="p-2 text-right text-green-600">180%</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-medium flex items-center gap-2">
                        <Search className="w-4 h-4 text-blue-500" />
                        Blog & Google
                      </td>
                      <td className="p-2 text-right">TSh 25,000</td>
                      <td className="p-2 text-right">18,200</td>
                      <td className="p-2 text-right">910</td>
                      <td className="p-2 text-right">65</td>
                      <td className="p-2 text-right">TSh 55,000</td>
                      <td className="p-2 text-right text-green-600">120%</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-medium flex items-center gap-2">
                        <Badge className="w-4 h-4 text-indigo-500" />
                        Soko Link
                      </td>
                      <td className="p-2 text-right">TSh 30,000</td>
                      <td className="p-2 text-right">35,600</td>
                      <td className="p-2 text-right">1,780</td>
                      <td className="p-2 text-right">125</td>
                      <td className="p-2 text-right">TSh 85,000</td>
                      <td className="p-2 text-right text-green-600">183%</td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-medium flex items-center gap-2">
                        <MousePointer className="w-4 h-4 text-green-500" />
                        Email Marketing
                      </td>
                      <td className="p-2 text-right">TSh 8,000</td>
                      <td className="p-2 text-right">12,800</td>
                      <td className="p-2 text-right">640</td>
                      <td className="p-2 text-right">32</td>
                      <td className="p-2 text-right">TSh 18,000</td>
                      <td className="p-2 text-right text-green-600">125%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Reports;
