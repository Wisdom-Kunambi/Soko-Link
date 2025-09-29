
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Plus } from "lucide-react";

const RecordSales = () => {
  const [saleData, setSaleData] = useState({
    product: "",
    quantity: "",
    unitPrice: "",
    customer: "",
    paymentMethod: "",
    notes: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Sale Recorded",
      description: "The sale has been successfully recorded in your system.",
    });
    // Reset form
    setSaleData({
      product: "",
      quantity: "",
      unitPrice: "",
      customer: "",
      paymentMethod: "",
      notes: ""
    });
  };

  const totalAmount = Number(saleData.quantity) * Number(saleData.unitPrice) || 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Record Sales</h1>
        <p className="text-muted-foreground">
          Record new sales transactions and update your inventory
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Sale Form */}
        <Card>
          <CardHeader>
            <CardTitle>New Sale</CardTitle>
            <CardDescription>Enter the details of the sale transaction</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="product">Product</Label>
                  <Select value={saleData.product} onValueChange={(value) => setSaleData({...saleData, product: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select product" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="product-a">Maize Flour (2kg)</SelectItem>
                      <SelectItem value="product-b">Cooking Oil (1L)</SelectItem>
                      <SelectItem value="product-c">Bar Soap Pack</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    placeholder="Enter quantity"
                    value={saleData.quantity}
                    onChange={(e) => setSaleData({...saleData, quantity: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="unitPrice">Unit Price (TSh)</Label>
                  <Input
                    id="unitPrice"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={saleData.unitPrice}
                    onChange={(e) => setSaleData({...saleData, unitPrice: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Total Amount</Label>
                  <div className="text-2xl font-bold text-primary">
                    TSh {totalAmount.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="customer">Customer</Label>
                <Input
                  id="customer"
                  placeholder="Customer name or ID"
                  value={saleData.customer}
                  onChange={(e) => setSaleData({...saleData, customer: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="paymentMethod">Payment Method</Label>
                <Select value={saleData.paymentMethod} onValueChange={(value) => setSaleData({...saleData, paymentMethod: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="card">Credit/Debit Card</SelectItem>
                    <SelectItem value="bank-transfer">Bank Transfer</SelectItem>
                    <SelectItem value="mobile-money">Mobile Money</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Additional notes about this sale"
                  value={saleData.notes}
                  onChange={(e) => setSaleData({...saleData, notes: e.target.value})}
                />
              </div>

              <Button type="submit" className="w-full">
                <Plus className="w-4 h-4 mr-2" />
                Record Sale
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Recent Sales */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
            <CardDescription>Your latest sale transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((sale) => (
                <div key={sale} className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Maize Flour (2kg)</p>
                    <p className="text-sm text-muted-foreground">Qty: 2 × TSh 4,500</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">TSh 9,000</p>
                    <p className="text-sm text-muted-foreground">Today, 2:30 PM</p>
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

export default RecordSales;
