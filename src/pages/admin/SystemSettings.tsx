
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

const SystemSettings = () => {
  const [settings, setSettings] = useState({
    commission: "3.5",
    currency: "TSh",
    maintenanceMode: false,
    autoApproval: true,
    smsEnabled: true
  });
  const { toast } = useToast();

  const handleSaveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "System settings have been updated successfully",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
        <p className="text-muted-foreground">
          Configure platform-wide settings and integrations
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Platform Configuration</CardTitle>
            <CardDescription>Basic platform settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Commission Rate (%)</Label>
              <Input
                type="number"
                step="0.1"
                value={settings.commission}
                onChange={(e) => setSettings({...settings, commission: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label>Default Currency</Label>
              <Input
                value={settings.currency}
                onChange={(e) => setSettings({...settings, currency: e.target.value})}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Maintenance Mode</Label>
                <p className="text-sm text-muted-foreground">Disable public access</p>
              </div>
              <Switch
                checked={settings.maintenanceMode}
                onCheckedChange={(checked) => setSettings({...settings, maintenanceMode: checked})}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto Product Approval</Label>
                <p className="text-sm text-muted-foreground">Automatically approve new products</p>
              </div>
              <Switch
                checked={settings.autoApproval}
                onCheckedChange={(checked) => setSettings({...settings, autoApproval: checked})}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Gateways</CardTitle>
            <CardDescription>Configure payment options</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {[
                { name: "M-Pesa", status: "Connected", color: "text-green-600" },
                { name: "Airtel Money", status: "Connected", color: "text-green-600" },
                { name: "Tigo Pesa", status: "Disconnected", color: "text-red-600" },
                { name: "Visa/Mastercard", status: "Connected", color: "text-green-600" },
              ].map((gateway) => (
                <div key={gateway.name} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{gateway.name}</p>
                    <p className={`text-sm ${gateway.color}`}>{gateway.status}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Configure
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Communication settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>SMS Notifications</Label>
                <p className="text-sm text-muted-foreground">Send SMS alerts to users</p>
              </div>
              <Switch
                checked={settings.smsEnabled}
                onCheckedChange={(checked) => setSettings({...settings, smsEnabled: checked})}
              />
            </div>
            <div className="space-y-2">
              <Label>SMS Provider API Key</Label>
              <Input placeholder="Enter SMS provider API key" type="password" />
            </div>
            <div className="space-y-2">
              <Label>Email SMTP Server</Label>
              <Input placeholder="smtp.gmail.com" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Categories</CardTitle>
            <CardDescription>Manage product categories</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                "Food & Beverages",
                "Electronics",
                "Fashion & Clothing",
                "Home & Garden",
                "Hardware & Tools"
              ].map((category) => (
                <div key={category} className="flex items-center justify-between p-2 border rounded">
                  <span className="text-sm">{category}</span>
                  <Button variant="ghost" size="sm">Edit</Button>
                </div>
              ))}
              <Button variant="outline" className="w-full">Add Category</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Button onClick={handleSaveSettings} className="w-full">
        Save All Settings
      </Button>
    </div>
  );
};

export default SystemSettings;
