
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

interface SokoLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SokoLinkModal = ({ isOpen, onClose }: SokoLinkModalProps) => {
  const packages = [
    {
      id: "basic",
      name: "Basic",
      price: "TZS 25,000",
      duration: "7 days",
      description: "Homepage feature / 7 days visibility",
      benefits: [
        "Homepage featured placement",
        "7 days visibility",
        "Basic store banner",
        "Enhanced search ranking"
      ]
    },
    {
      id: "pro",
      name: "Pro",
      price: "TZS 50,000",
      duration: "14 days",
      description: "Homepage + top search results / 14 days",
      benefits: [
        "Homepage featured placement",
        "Top search results priority",
        "14 days visibility",
        "Premium store banner",
        "Enhanced search ranking",
        "Performance analytics"
      ],
      popular: true
    },
    {
      id: "premium",
      name: "Premium",
      price: "TZS 85,000",
      duration: "30 days",
      description: "Homepage, search, and newsletter spot / 30 days",
      benefits: [
        "Homepage featured placement",
        "Top search results priority",
        "Newsletter spotlight feature",
        "30 days visibility",
        "Premium store banner",
        "Enhanced search ranking",
        "Detailed performance analytics",
        "Priority customer support"
      ]
    }
  ];

  const handleBuyCredit = (packageId: string) => {
    console.log(`Buying credit for package: ${packageId}`);
    // Here you would integrate with payment system
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Soko Link Featured Placement</DialogTitle>
          <DialogDescription>
            Get premium visibility on our homepage and top search results to maximize your store's reach
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {packages.map((pkg) => (
            <Card key={pkg.id} className={`relative ${pkg.popular ? 'border-indigo-500 border-2' : ''}`}>
              {pkg.popular && (
                <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-indigo-500">
                  Most Popular
                </Badge>
              )}
              
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl">{pkg.name}</CardTitle>
                <CardDescription className="text-sm">{pkg.description}</CardDescription>
                <div className="mt-4">
                  <div className="text-3xl font-bold text-indigo-600">{pkg.price}</div>
                  <div className="text-sm text-gray-500">{pkg.duration} visibility</div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="space-y-3 mb-6">
                  {pkg.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  className="w-full bg-indigo-600 hover:bg-indigo-700"
                  onClick={() => handleBuyCredit(pkg.id)}
                >
                  Buy Credit
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 p-4 bg-indigo-50 rounded-lg">
          <p className="text-sm text-gray-700">
            <strong>How it works:</strong> After purchasing, your store will be featured on our homepage 
            and prioritized in search results. You'll receive detailed analytics showing increased 
            visibility and traffic throughout the campaign duration.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SokoLinkModal;
