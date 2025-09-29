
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
import { DollarSign, TrendingUp, Users, AlertTriangle, Eye } from "lucide-react";

const CapitalManagement = () => {
  const capitalStats = [
    { title: "Total Loans Disbursed", value: "TSh 2.8B", icon: DollarSign, change: "+18%" },
    { title: "Active Loans", value: "1,247", icon: Users, change: "+12%" },
    { title: "Default Rate", value: "2.3%", icon: AlertTriangle, change: "-0.5%" },
    { title: "Portfolio Growth", value: "28.7%", icon: TrendingUp, change: "+8%" },
  ];

  const loans = [
    { id: "LN-001", merchant: "Ulonda's Fashion", amount: "TSh 2,500,000", status: "active", term: "12 months", disbursed: "2024-01-15" },
    { id: "LN-002", merchant: "Tech Solutions", amount: "TSh 1,800,000", status: "pending", term: "18 months", disbursed: "-" },
    { id: "LN-003", merchant: "Fresh Foods", amount: "TSh 3,200,000", status: "completed", term: "24 months", disbursed: "2023-06-10" },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'pending': return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case 'completed': return <Badge className="bg-blue-100 text-blue-800">Completed</Badge>;
      case 'defaulted': return <Badge className="bg-red-100 text-red-800">Defaulted</Badge>;
      default: return <Badge>Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Capital Management</h1>
        <p className="text-muted-foreground">
          Loan management, credit assessments, banking partner data
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {capitalStats.map((stat) => (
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
          <CardTitle>Loan Portfolio</CardTitle>
          <CardDescription>
            Current loan applications and disbursements
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Loan ID</TableHead>
                <TableHead>Merchant</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Term</TableHead>
                <TableHead>Disbursed</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loans.map((loan) => (
                <TableRow key={loan.id}>
                  <TableCell className="font-medium">{loan.id}</TableCell>
                  <TableCell>{loan.merchant}</TableCell>
                  <TableCell>{loan.amount}</TableCell>
                  <TableCell>{getStatusBadge(loan.status)}</TableCell>
                  <TableCell>{loan.term}</TableCell>
                  <TableCell>{loan.disbursed}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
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

export default CapitalManagement;
