
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

interface PurchaseHistoryItem {
  id: string;
  date: string;
  amount: number;
  credits: number;
  status: "completed" | "pending" | "failed";
  paymentMethod: string;
}

const CreditBalance = () => {
  const [showHistory, setShowHistory] = useState(false);
  
  const currentCredits = 377;
  const totalCredits = 500;
  const usagePercentage = Math.round((currentCredits / totalCredits) * 100);

  const purchaseHistory: PurchaseHistoryItem[] = [
    {
      id: "PH001",
      date: "2024-01-15",
      amount: 2500,
      credits: 250,
      status: "completed",
      paymentMethod: "M-Pesa"
    },
    {
      id: "PH002", 
      date: "2024-01-10",
      amount: 5000,
      credits: 500,
      status: "completed",
      paymentMethod: "WhatsApp Credits"
    },
    {
      id: "PH003",
      date: "2024-01-05",
      amount: 1500,
      credits: 150,
      status: "completed",
      paymentMethod: "Email Credits"
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>;
      case "failed":
        return <Badge className="bg-red-100 text-red-800">Failed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <>
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Credit Balance</CardTitle>
          <p className="text-muted-foreground">Current usage & available credits</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-3xl font-bold">{currentCredits} used of {totalCredits}</span>
            <span className="text-2xl font-bold">{usagePercentage}%</span>
          </div>
          
          <Progress value={usagePercentage} className="h-3" />
          
          <div className="flex gap-4">
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => setShowHistory(true)}
            >
              View History
            </Button>
            <Button className="flex-1 bg-cyan-500 hover:bg-cyan-600">
              Buy More
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog open={showHistory} onOpenChange={setShowHistory}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Purchase History</DialogTitle>
            <DialogDescription>
              View your past credit purchases and transactions
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {purchaseHistory.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{item.paymentMethod}</span>
                    {getStatusBadge(item.status)}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {new Date(item.date).toLocaleDateString()} • {item.credits} credits
                  </p>
                </div>
                <div className="text-right">
                  <div className="font-semibold">TSh {item.amount.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CreditBalance;
