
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
import { Activity, Server, Database, Globe, AlertTriangle } from "lucide-react";

const PlatformHealth = () => {
  const healthStats = [
    { title: "System Uptime", value: "99.97%", icon: Activity, change: "+0.02%" },
    { title: "Response Time", value: "145ms", icon: Server, change: "-23ms" },
    { title: "Database Load", value: "67%", icon: Database, change: "-5%" },
    { title: "API Calls", value: "2.4M", icon: Globe, change: "+18%" },
  ];

  const services = [
    { name: "Authentication Service", status: "healthy", uptime: "99.98%", responseTime: "89ms", lastCheck: "2024-12-13 14:30" },
    { name: "Payment Gateway", status: "healthy", uptime: "99.95%", responseTime: "156ms", lastCheck: "2024-12-13 14:30" },
    { name: "Database Cluster", status: "warning", uptime: "99.87%", responseTime: "234ms", lastCheck: "2024-12-13 14:29" },
    { name: "File Storage", status: "healthy", uptime: "99.99%", responseTime: "78ms", lastCheck: "2024-12-13 14:30" },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'healthy': return <Badge className="bg-green-100 text-green-800">Healthy</Badge>;
      case 'warning': return <Badge className="bg-yellow-100 text-yellow-800">Warning</Badge>;
      case 'critical': return <Badge className="bg-red-100 text-red-800">Critical</Badge>;
      default: return <Badge>Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Platform Health</h1>
        <p className="text-muted-foreground">
          System monitoring, uptime, performance metrics
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {healthStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">{stat.change}</span> from last hour
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Service Status</CardTitle>
            <CardDescription>Real-time health monitoring of platform services</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Uptime</TableHead>
                  <TableHead>Response</TableHead>
                  <TableHead>Last Check</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {services.map((service) => (
                  <TableRow key={service.name}>
                    <TableCell className="font-medium">{service.name}</TableCell>
                    <TableCell>{getStatusBadge(service.status)}</TableCell>
                    <TableCell>{service.uptime}</TableCell>
                    <TableCell>{service.responseTime}</TableCell>
                    <TableCell>{service.lastCheck}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
            <CardDescription>System alerts and notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { type: "warning", message: "Database response time elevated", time: "2 minutes ago" },
                { type: "info", message: "Scheduled maintenance completed", time: "1 hour ago" },
                { type: "success", message: "All systems operational", time: "3 hours ago" }
              ].map((alert, i) => (
                <div key={i} className="flex items-center space-x-3 p-3 border rounded-lg">
                  <AlertTriangle className={`w-4 h-4 ${
                    alert.type === 'warning' ? 'text-yellow-500' : 
                    alert.type === 'info' ? 'text-blue-500' : 'text-green-500'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">{alert.time}</p>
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

export default PlatformHealth;
