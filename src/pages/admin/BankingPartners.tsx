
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
import { Building2, DollarSign, TrendingUp, Activity, Settings } from "lucide-react";

const BankingPartners = () => {
  const bankingStats = [
    { title: "Active Partners", value: "12", icon: Building2, change: "+2" },
    { title: "Total Volume", value: "TSh 125.8M", icon: DollarSign, change: "+15%" },
    { title: "Revenue Share", value: "TSh 8.9M", icon: TrendingUp, change: "+18%" },
    { title: "API Uptime", value: "99.9%", icon: Activity, change: "+0.1%" },
  ];

  const partners = [
    { name: "CRDB Bank", status: "active", volume: "TSh 45.2M", uptime: "99.8%", lastSync: "2024-12-13 14:30" },
    { name: "NMB Bank", status: "active", volume: "TSh 38.7M", uptime: "99.9%", lastSync: "2024-12-13 14:28" },
    { name: "Equity Bank", status: "maintenance", volume: "TSh 32.1M", uptime: "98.5%", lastSync: "2024-12-13 12:15" },
    { name: "Stanbic Bank", status: "active", volume: "TSh 9.8M", uptime: "99.7%", lastSync: "2024-12-13 14:25" },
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
        <h1 className="text-3xl font-bold tracking-tight">Banking Partners</h1>
        <p className="text-muted-foreground">
          Banking integration metrics, revenue sharing, reconciliation
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {bankingStats.map((stat) => (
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
          <CardTitle>Partner Banks</CardTitle>
          <CardDescription>
            Integration status and performance metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Bank</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Volume (30d)</TableHead>
                <TableHead>Uptime</TableHead>
                <TableHead>Last Sync</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {partners.map((partner) => (
                <TableRow key={partner.name}>
                  <TableCell className="font-medium">{partner.name}</TableCell>
                  <TableCell>{getStatusBadge(partner.status)}</TableCell>
                  <TableCell>{partner.volume}</TableCell>
                  <TableCell>{partner.uptime}</TableCell>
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

export default BankingPartners;
