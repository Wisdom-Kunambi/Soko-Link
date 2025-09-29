
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { 
  Plus, 
  Send, 
  MessageCircle, 
  Mail, 
  BarChart3, 
  Users, 
  TrendingUp, 
  CreditCard,
  Smartphone,
  DollarSign,
  Calendar,
  Target,
  Eye,
  Clock,
  Megaphone
} from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";
import CreditBalance from "@/components/CreditBalance";

const Campaigns = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [campaign, setCampaign] = useState({
    name: "",
    channel: "",
    message: "",
    audience: "",
    schedule: "now"
  });
  const { toast } = useToast();

  const handleCreateCampaign = () => {
    toast({
      title: "Campaign Created",
      description: `${campaign.name} has been scheduled successfully`,
    });
    setShowCreateForm(false);
    setCampaign({ name: "", channel: "", message: "", audience: "", schedule: "now" });
  };

  const channelMixData = [
    { name: "SMS", value: 45, color: "#3b82f6" },
    { name: "WhatsApp", value: 35, color: "#22c55e" },
    { name: "Email", value: 20, color: "#f59e0b" }
  ];

  const dailySpendData = [
    { day: "Mon", SMS: 120, WhatsApp: 80, Email: 40 },
    { day: "Tue", SMS: 150, WhatsApp: 90, Email: 50 },
    { day: "Wed", SMS: 100, WhatsApp: 110, Email: 60 },
    { day: "Thu", SMS: 180, WhatsApp: 70, Email: 30 },
    { day: "Fri", SMS: 200, WhatsApp: 95, Email: 55 },
    { day: "Sat", SMS: 90, WhatsApp: 120, Email: 70 },
    { day: "Sun", SMS: 130, WhatsApp: 85, Email: 45 }
  ];

  const recentCampaigns = [
    { id: 1, name: "Flash Sale Alert", channel: "SMS", reach: 1247, ctr: "8.5%", status: "Active" },
    { id: 2, name: "New Product Launch", channel: "WhatsApp", reach: 892, ctr: "12.3%", status: "Completed" },
    { id: 3, name: "Weekly Newsletter", channel: "Email", reach: 2156, ctr: "6.2%", status: "Scheduled" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Campaigns</h1>
          <p className="text-muted-foreground">
            Launch and track your marketing campaigns across SMS, WhatsApp, and Email
          </p>
        </div>
        <Button onClick={() => setShowCreateForm(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Create Campaign
        </Button>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Users className="w-4 h-4" />
              Total Reach
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4,295</div>
            <p className="text-xs text-muted-foreground">+12% from last week</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Target className="w-4 h-4" />
              CTR
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">9.2%</div>
            <p className="text-xs text-muted-foreground">+2.1% from last week</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Conversion Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">3.8%</div>
            <p className="text-xs text-muted-foreground">+0.5% from last week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Total Spend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">TSh 156K</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Campaign Summary */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Campaign Summary</CardTitle>
              <CardDescription>Channel performance and daily spending breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="text-sm font-medium mb-3">Channel Mix</h4>
                  <ChartContainer config={{ SMS: { color: "#3b82f6" }, WhatsApp: { color: "#22c55e" }, Email: { color: "#f59e0b" } }}>
                    <ResponsiveContainer width="100%" height={200}>
                      <PieChart>
                        <Pie
                          data={channelMixData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={80}
                          dataKey="value"
                        >
                          {channelMixData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <ChartTooltip content={<ChartTooltipContent />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </div>

                <div>
                  <h4 className="text-sm font-medium mb-3">Daily Spend</h4>
                  <ChartContainer config={{ SMS: { color: "#3b82f6" }, WhatsApp: { color: "#22c55e" }, Email: { color: "#f59e0b" } }}>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={dailySpendData}>
                        <XAxis dataKey="day" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="SMS" stackId="a" fill="#3b82f6" />
                        <Bar dataKey="WhatsApp" stackId="a" fill="#22c55e" />
                        <Bar dataKey="Email" stackId="a" fill="#f59e0b" />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Campaigns */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Campaigns</CardTitle>
              <CardDescription>Track your latest campaign performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentCampaigns.map((campaign) => (
                  <div key={campaign.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{campaign.name}</h4>
                        <Badge variant={campaign.status === "Active" ? "default" : campaign.status === "Completed" ? "secondary" : "outline"}>
                          {campaign.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{campaign.channel} • {campaign.reach} reached</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{campaign.ctr} CTR</div>
                      <Button variant="ghost" size="sm" className="h-auto p-0 mt-1">
                        <Eye className="w-3 h-3 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Credit Purchase & Quick Actions */}
        <div className="space-y-6">
          {/* Credit Balance Component */}
          <CreditBalance />

          <Card>
            <CardHeader>
              <CardTitle>Credit Purchase</CardTitle>
              <CardDescription>Top up your campaign credits</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-3">
                <Button variant="outline" className="justify-start gap-3 h-auto p-4">
                  <Smartphone className="w-5 h-5 text-red-600" />
                  <div className="text-left">
                    <div className="font-medium">Vodacom M-Pesa</div>
                    <div className="text-xs text-muted-foreground">SMS Credits</div>
                  </div>
                </Button>
                
                <Button variant="outline" className="justify-start gap-3 h-auto p-4">
                  <MessageCircle className="w-5 h-5 text-green-600" />
                  <div className="text-left">
                    <div className="font-medium">WhatsApp Credits</div>
                    <div className="text-xs text-muted-foreground">Business messaging</div>
                  </div>
                </Button>
                
                <Button variant="outline" className="justify-start gap-3 h-auto p-4">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <div className="text-left">
                    <div className="font-medium">Email Credits</div>
                    <div className="text-xs text-muted-foreground">Newsletter & marketing</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Launch campaigns instantly</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start gap-3" variant="outline">
                <MessageCircle className="w-4 h-4" />
                Bulk SMS
              </Button>
              
              <Button className="w-full justify-start gap-3" variant="outline">
                <MessageCircle className="w-4 h-4 text-green-600" />
                WhatsApp Broadcast
              </Button>
              
              <Button className="w-full justify-start gap-3" variant="outline">
                <Mail className="w-4 h-4" />
                Email Campaign
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Create Campaign Modal/Form */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl mx-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Megaphone className="w-5 h-5" />
                Create New Campaign
              </CardTitle>
              <CardDescription>Set up your marketing campaign</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Campaign Name</Label>
                <Input
                  placeholder="Enter campaign name"
                  value={campaign.name}
                  onChange={(e) => setCampaign({...campaign, name: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label>Choose Channel</Label>
                <Select value={campaign.channel} onValueChange={(value) => setCampaign({...campaign, channel: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select channel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sms">SMS</SelectItem>
                    <SelectItem value="whatsapp">WhatsApp</SelectItem>
                    <SelectItem value="email">Email</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Target Audience</Label>
                <Select value={campaign.audience} onValueChange={(value) => setCampaign({...campaign, audience: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select audience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Contacts</SelectItem>
                    <SelectItem value="vip">VIP Customers</SelectItem>
                    <SelectItem value="recent">Recent Buyers</SelectItem>
                    <SelectItem value="location">By Location</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Message</Label>
                <Textarea
                  placeholder="Write your campaign message..."
                  rows={4}
                  value={campaign.message}
                  onChange={(e) => setCampaign({...campaign, message: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label>Schedule</Label>
                <Select value={campaign.schedule} onValueChange={(value) => setCampaign({...campaign, schedule: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="When to send" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="now">Send Now</SelectItem>
                    <SelectItem value="later">Schedule for Later</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={() => setShowCreateForm(false)} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={handleCreateCampaign} className="flex-1 gap-2">
                  <Send className="w-4 h-4" />
                  Create Campaign
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Campaigns;
