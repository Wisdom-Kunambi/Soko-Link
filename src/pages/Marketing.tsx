
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Send, MessageCircle, Mail, BarChart3 } from "lucide-react";

const campaigns = [
  {
    id: 1,
    name: "New Year Sale",
    type: "SMS",
    sent: 156,
    delivered: 152,
    clicks: 23,
    status: "Completed"
  },
  {
    id: 2,
    name: "Product Launch",
    type: "WhatsApp",
    sent: 89,
    delivered: 87,
    clicks: 34,
    status: "Active"
  },
  {
    id: 3,
    name: "Weekly Newsletter",
    type: "Email",
    sent: 234,
    delivered: 198,
    clicks: 45,
    status: "Scheduled"
  }
];

const Marketing = () => {
  const [smsForm, setSmsForm] = useState({
    recipients: "all",
    message: ""
  });
  const [whatsappForm, setWhatsappForm] = useState({
    recipients: "all",
    message: ""
  });
  const [emailForm, setEmailForm] = useState({
    recipients: "all",
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSendSMS = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "SMS Campaign Sent",
      description: "Your SMS has been sent to selected recipients.",
    });
    setSmsForm({ recipients: "all", message: "" });
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "WhatsApp Broadcast Sent",
      description: "Your WhatsApp message has been sent successfully.",
    });
    setWhatsappForm({ recipients: "all", message: "" });
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Email Newsletter Sent",
      description: "Your email campaign has been sent to subscribers.",
    });
    setEmailForm({ recipients: "all", subject: "", message: "" });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "default";
      case "Active": return "secondary";
      case "Scheduled": return "outline";
      default: return "default";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Marketing Hub</h1>
        <p className="text-muted-foreground">
          Manage SMS, WhatsApp, and email campaigns to reach your customers
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Messages Sent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">1,247</div>
            <p className="text-xs text-muted-foreground">Across all channels</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Engagement Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">18.5%</div>
            <p className="text-xs text-muted-foreground">Average click rate</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Contacts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">487</div>
            <p className="text-xs text-muted-foreground">Subscribed users</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="campaigns" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="sms">SMS</TabsTrigger>
          <TabsTrigger value="whatsapp">WhatsApp</TabsTrigger>
          <TabsTrigger value="email">Email</TabsTrigger>
        </TabsList>

        <TabsContent value="campaigns" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Campaign Analytics
              </CardTitle>
              <CardDescription>Track performance of your marketing campaigns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {campaigns.map((campaign) => (
                  <div key={campaign.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{campaign.name}</h4>
                        <Badge variant={getStatusColor(campaign.status)}>{campaign.status}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{campaign.type} Campaign</p>
                    </div>
                    <div className="text-right space-y-1">
                      <div className="text-sm">
                        <span className="font-medium">{campaign.clicks}</span> clicks from{" "}
                        <span className="font-medium">{campaign.delivered}</span> delivered
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {((campaign.clicks / campaign.delivered) * 100).toFixed(1)}% engagement rate
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sms" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                Send SMS Campaign
              </CardTitle>
              <CardDescription>Send bulk SMS messages to your customers</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSendSMS} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="sms-recipients">Recipients</Label>
                  <Select value={smsForm.recipients} onValueChange={(value) => setSmsForm({...smsForm, recipients: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select recipients" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Customers (487)</SelectItem>
                      <SelectItem value="vip">VIP Customers (23)</SelectItem>
                      <SelectItem value="recent">Recent Buyers (156)</SelectItem>
                      <SelectItem value="custom">Custom List</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sms-message">Message</Label>
                  <Textarea
                    id="sms-message"
                    placeholder="Enter your SMS message (160 characters max)..."
                    value={smsForm.message}
                    onChange={(e) => setSmsForm({...smsForm, message: e.target.value})}
                    maxLength={160}
                    className="resize-none"
                  />
                  <p className="text-xs text-muted-foreground">
                    {smsForm.message.length}/160 characters
                  </p>
                </div>

                <Button type="submit" className="w-full">
                  <Send className="w-4 h-4 mr-2" />
                  Send SMS Campaign
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="whatsapp" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                WhatsApp Broadcast
              </CardTitle>
              <CardDescription>Send WhatsApp messages to your customer groups</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSendWhatsApp} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="wa-recipients">Recipients</Label>
                  <Select value={whatsappForm.recipients} onValueChange={(value) => setWhatsappForm({...whatsappForm, recipients: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select recipients" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All WhatsApp Contacts (312)</SelectItem>
                      <SelectItem value="groups">Customer Groups (5)</SelectItem>
                      <SelectItem value="loyal">Loyal Customers (89)</SelectItem>
                      <SelectItem value="custom">Custom Selection</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="wa-message">Message</Label>
                  <Textarea
                    id="wa-message"
                    placeholder="Enter your WhatsApp message..."
                    value={whatsappForm.message}
                    onChange={(e) => setWhatsappForm({...whatsappForm, message: e.target.value})}
                    rows={4}
                    className="resize-none"
                  />
                </div>

                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm text-blue-800">
                    💡 <strong>Tip:</strong> Include emojis and personal touches to increase engagement rates
                  </p>
                </div>

                <Button type="submit" className="w-full">
                  <Send className="w-4 h-4 mr-2" />
                  Send WhatsApp Broadcast
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="email" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Email Newsletter
              </CardTitle>
              <CardDescription>Create and send email campaigns to subscribers</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSendEmail} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email-recipients">Recipients</Label>
                  <Select value={emailForm.recipients} onValueChange={(value) => setEmailForm({...emailForm, recipients: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select recipients" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Subscribers (234)</SelectItem>
                      <SelectItem value="newsletter">Newsletter Subscribers (189)</SelectItem>
                      <SelectItem value="customers">Customer List (145)</SelectItem>
                      <SelectItem value="custom">Custom Segment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email-subject">Subject Line</Label>
                  <Input
                    id="email-subject"
                    placeholder="Enter email subject..."
                    value={emailForm.subject}
                    onChange={(e) => setEmailForm({...emailForm, subject: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email-message">Email Content</Label>
                  <Textarea
                    id="email-message"
                    placeholder="Enter your email content..."
                    value={emailForm.message}
                    onChange={(e) => setEmailForm({...emailForm, message: e.target.value})}
                    rows={6}
                    className="resize-none"
                  />
                </div>

                <Button type="submit" className="w-full">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Email Campaign
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Marketing;
