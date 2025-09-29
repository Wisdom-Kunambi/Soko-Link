
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import PaymentOptions from "@/components/marketplace/PaymentOptions";

const Checkout = () => {
  const [orderData, setOrderData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    paymentMethod: ""
  });
  const [selectedPaymentOption, setSelectedPaymentOption] = useState("");
  const { toast } = useToast();

  const handlePaymentMethodSelect = (method: string) => {
    setSelectedPaymentOption(method);
  };

  const handlePlaceOrder = () => {
    if (!selectedPaymentOption) {
      toast({
        title: "Payment Option Required",
        description: "Please select a payment option to continue",
        variant: "destructive"
      });
      return;
    }

    switch(selectedPaymentOption) {
      case "immediate":
        toast({
          title: "Processing Payment",
          description: "Redirecting to payment gateway...",
        });
        break;
      case "save-later":
        toast({
          title: "Order Saved",
          description: "Your order has been saved. You can complete payment later from your account.",
        });
        break;
      case "payment-request":
        toast({
          title: "Payment Request Created",
          description: "A shareable payment link has been created. Share it with someone to help you complete the payment.",
        });
        break;
      default:
        toast({
          title: "Order Placed Successfully",
          description: "Your order has been placed and will be processed shortly",
        });
    }
  };

  const orderItems = [
    { name: "Premium Maize Flour 2kg", quantity: 2, price: 9000 },
    { name: "Samsung Galaxy Phone", quantity: 1, price: 450000 },
  ];

  const subtotal = 459000;
  const shipping = 5000;
  const total = subtotal + shipping;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Delivery Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input
                    placeholder="Enter your full name"
                    value={orderData.name}
                    onChange={(e) => setOrderData({...orderData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input
                    placeholder="+255 123 456 789"
                    value={orderData.phone}
                    onChange={(e) => setOrderData({...orderData, phone: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Delivery Address</Label>
                <Input
                  placeholder="Enter your delivery address"
                  value={orderData.address}
                  onChange={(e) => setOrderData({...orderData, address: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>City</Label>
                <Select value={orderData.city} onValueChange={(value) => setOrderData({...orderData, city: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dar-es-salaam">Dar es Salaam</SelectItem>
                    <SelectItem value="mwanza">Mwanza</SelectItem>
                    <SelectItem value="arusha">Arusha</SelectItem>
                    <SelectItem value="dodoma">Dodoma</SelectItem>
                    <SelectItem value="mbeya">Mbeya</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={orderData.paymentMethod} onValueChange={(value) => setOrderData({...orderData, paymentMethod: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select payment method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mpesa">M-Pesa</SelectItem>
                  <SelectItem value="airtel">Airtel Money</SelectItem>
                  <SelectItem value="card">Credit/Debit Card</SelectItem>
                  <SelectItem value="cod">Cash on Delivery</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <PaymentOptions onPaymentMethodSelect={handlePaymentMethodSelect} showInCheckout={true} />
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {orderItems.map((item, i) => (
                <div key={i} className="flex justify-between">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <span>TSh {item.price.toLocaleString()}</span>
                </div>
              ))}
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>TSh {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>TSh {shipping.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>TSh {total.toLocaleString()}</span>
                </div>
              </div>
              <Button onClick={handlePlaceOrder} className="w-full">
                Place Order
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
