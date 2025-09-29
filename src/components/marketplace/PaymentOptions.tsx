
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { CreditCard, Clock, Share2 } from "lucide-react";

interface PaymentOptionsProps {
  onPaymentMethodSelect: (method: string) => void;
  showInCheckout?: boolean;
}

const PaymentOptions = ({ onPaymentMethodSelect, showInCheckout = false }: PaymentOptionsProps) => {
  const [selectedMethod, setSelectedMethod] = useState("");
  const { toast } = useToast();
  const { t } = useLanguage();

  const generatePaymentRequestLink = () => {
    const baseUrl = window.location.origin;
    const requestId = Math.random().toString(36).substr(2, 9);
    const shareableLink = `${baseUrl}/marketplace/payment-request/${requestId}`;
    
    // Copy to clipboard
    navigator.clipboard.writeText(shareableLink);
    
    toast({
      title: t('marketplace.paymentRequestCreated') || "Payment Request Created",
      description: t('marketplace.linkCopied') || "Shareable payment link copied to clipboard",
    });
    
    return shareableLink;
  };

  const handleMethodSelection = (method: string) => {
    setSelectedMethod(method);
    
    switch(method) {
      case "pay-now":
        onPaymentMethodSelect("immediate");
        break;
      case "save-pay-later":
        toast({
          title: t('marketplace.orderSaved') || "Order Saved",
          description: t('marketplace.payLaterSaved') || "Your order has been saved. You can complete payment later.",
        });
        onPaymentMethodSelect("save-later");
        break;
      case "request-payment":
        const link = generatePaymentRequestLink();
        onPaymentMethodSelect("payment-request");
        break;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('marketplace.paymentOptions') || "Payment Options"}</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup value={selectedMethod} onValueChange={handleMethodSelection}>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-accent/50">
              <RadioGroupItem value="pay-now" id="pay-now" />
              <Label htmlFor="pay-now" className="flex items-center gap-2 cursor-pointer flex-1">
                <CreditCard className="w-4 h-4" />
                <span>{t('marketplace.payNow') || "Pay Now"}</span>
              </Label>
            </div>
            
            <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-accent/50">
              <RadioGroupItem value="save-pay-later" id="save-pay-later" />
              <Label htmlFor="save-pay-later" className="flex items-center gap-2 cursor-pointer flex-1">
                <Clock className="w-4 h-4" />
                <span>{t('marketplace.savePayLater') || "Save & Pay Later"}</span>
              </Label>
            </div>
            
            <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-accent/50">
              <RadioGroupItem value="request-payment" id="request-payment" />
              <Label htmlFor="request-payment" className="flex items-center gap-2 cursor-pointer flex-1">
                <Share2 className="w-4 h-4" />
                <span>{t('marketplace.requestPayment') || "Request Payment"}</span>
              </Label>
            </div>
          </div>
        </RadioGroup>
        
        {selectedMethod === "request-payment" && (
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-700">
              {t('marketplace.requestPaymentDesc') || "A shareable link will be created that allows someone else to complete this payment for you."}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PaymentOptions;
