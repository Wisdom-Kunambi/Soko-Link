
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Mail, MessageSquare, Users, Send } from "lucide-react";

const AdminMarketing = () => {
  const [campaign, setCampaign] = useState({
    type: "",
    audience: "",
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSendCampaign = () => {
    toast({
      title: "Campaign Sent",
      description: "Marketing campaign has been sent successfully",
    });
    setCampaign({ type: "", audience: "", subject: "", message: "" });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Marketing Center</h1>
        <p className="text-muted-foreground">
          Send bulk communications to platform users
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Create Campaign</CardTitle>
              <CardDescription>Send emails or SMS to users</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Campaign Type</Label>
                  <Select value={campaign.type} onValueChange={(value) => setCampaign({...campaign, type: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="sms">SMS</SelectItem>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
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
                      <SelectItem value="all">All Users</SelectItem>
                      <SelectItem value="active">Active Users</SelectItem>
                      <SelectItem value="inactive">Inactive Users</SelectItem>
                      <SelectItem value="new">New Users</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Subject/Title</Label>
                <Input
                  placeholder="Campaign subject or title"
                  value={campaign.subject}
                  onChange={(e) => setCampaign({...campaign, subject: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label>Message</Label>
                <Textarea
                  placeholder="Write your campaign message..."
                  rows={6}
                  value={campaign.message}
                  onChange={(e) => setCampaign({...campaign, message: e.target.value})}
                />
              </div>

              <Button onClick={handleSendCampaign} className="w-full">
                <Send className="w-4 h-4 mr-2" />
                Send Campaign
              </Button>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Campaign Stats</CardTitle>
              <CardDescription>Recent campaign performance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="font-medium">Email Campaigns</p>
                  <p className="text-sm text-muted-foreground">85% open rate</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MessageSquare className="w-8 h-8 text-green-600" />
                <div>
                  <p className="font-medium">SMS Campaigns</p>
                  <p className="text-sm text-muted-foreground">92% delivery rate</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="w-8 h-8 text-purple-600" />
                <div>
                  <p className="font-medium">Total Reach</p>
                  <p className="text-sm text-muted-foreground">2,547 users</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Recent Campaigns</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { title: "New Features Update", type: "Email", sent: "2 hours ago" },
                  { title: "Payment Reminder", type: "SMS", sent: "1 day ago" },
                  { title: "Marketing Tips", type: "WhatsApp", sent: "3 days ago" },
                ].map((campaign, i) => (
                  <div key={i} className="text-sm">
                    <p className="font-medium">{campaign.title}</p>
                    <p className="text-muted-foreground">{campaign.type} • {campaign.sent}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminMarketing;
