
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
import { Shield, AlertTriangle, CheckCircle, FileText, Download } from "lucide-react";

const Compliance = () => {
  const complianceStats = [
    { title: "Compliance Score", value: "98.5%", icon: Shield, change: "+2%" },
    { title: "KYC Pending", value: "23", icon: AlertTriangle, change: "-5%" },
    { title: "AML Checks", value: "2,524", icon: CheckCircle, change: "+12%" },
    { title: "Audit Reports", value: "156", icon: FileText, change: "+8%" },
  ];

  const complianceItems = [
    { merchant: "Tech Solutions Hub", type: "KYC", status: "pending", priority: "high", dueDate: "2024-12-20" },
    { merchant: "Fresh Foods Market", type: "AML", status: "completed", priority: "medium", dueDate: "2024-12-15" },
    { merchant: "Beauty Corner", type: "Document Verification", status: "review", priority: "high", dueDate: "2024-12-18" },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed': return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'pending': return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'review': return <Badge className="bg-blue-100 text-blue-800">In Review</Badge>;
      default: return <Badge>Unknown</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high': return <Badge variant="destructive">High</Badge>;
      case 'medium': return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>;
      case 'low': return <Badge className="bg-gray-100 text-gray-800">Low</Badge>;
      default: return <Badge>Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Compliance Management</h1>
        <p className="text-muted-foreground">
          KYC/AML monitoring, regulatory reporting, and audit trails
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {complianceStats.map((stat) => (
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

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Compliance Tasks</CardTitle>
            <CardDescription>Pending compliance and verification items</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Merchant</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Due Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {complianceItems.map((item, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">{item.merchant}</TableCell>
                    <TableCell>{item.type}</TableCell>
                    <TableCell>{getStatusBadge(item.status)}</TableCell>
                    <TableCell>{getPriorityBadge(item.priority)}</TableCell>
                    <TableCell>{item.dueDate}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Regulatory Reports</CardTitle>
            <CardDescription>Generated compliance and audit reports</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                "Monthly AML Compliance Report - November 2024",
                "KYC Verification Summary - Q4 2024",
                "Regulatory Audit Trail - December 2024",
                "Transaction Monitoring Report - Week 49"
              ].map((report, i) => (
                <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{report}</span>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Compliance;
