
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Smartphone, Users, MessageSquare, Activity, Settings } from "lucide-react";

const TelcoPartners = () => {
  const telcoStats = [
    { title: "Active Partners", value: "5", icon: Smartphone, change: "+1" },
    { title: "User Acquisition", value: "15,432", icon: Users, change: "+22%" },
    { title: "SMS Sent", value: "45,789", icon: MessageSquare, change: "+8%" },
    { title: "API Uptime", value: "99.7%", icon: Activity, change: "+0.2%" },
  ];

  const partners = [
    { name: "Vodacom (M-Pesa)", status: "active", users: "8,542", coverage: "99.2%", lastSync: "2024-12-13 14:30" },
    { name: "Tigo Tanzania", status: "active", users: "4,231", coverage: "97.8%", lastSync: "2024-12-13 14:25" },
    { name: "Airtel Tanzania", status: "active", users: "2,659", coverage: "96.5%", lastSync: "2024-12-13 14:20" },
    { name: "Halotel", status: "maintenance", users: "987", coverage: "94.2%", lastSync: "2024-12-13 11:45" },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'maintenance': return <Badge className="bg-yellow-100 text-yellow-800">Maintenance</Badge>;
      case 'inactive': return <Badge className="bg-red-100 text-red-800">Inactive</Badge>;
      default: return <Badge>Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Telco Partners</h1>
        <p className="text-muted-foreground">
          User acquisition stats, mobile services, communication channels
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {telcoStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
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

      <Card>
        <CardHeader>
          <CardTitle>Telecom Partners</CardTitle>
          <CardDescription>
            Mobile network integration and user acquisition metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Provider</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Active Users</TableHead>
                <TableHead>Coverage</TableHead>
                <TableHead>Last Sync</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {partners.map((partner) => (
                <TableRow key={partner.name}>
                  <TableCell className="font-medium">{partner.name}</TableCell>
                  <TableCell>{getStatusBadge(partner.status)}</TableCell>
                  <TableCell>{partner.users}</TableCell>
                  <TableCell>{partner.coverage}</TableCell>
                  <TableCell>{partner.lastSync}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default TelcoPartners;
