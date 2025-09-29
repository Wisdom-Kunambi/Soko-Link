
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

interface BlogGoogleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BlogGoogleModal = ({ isOpen, onClose }: BlogGoogleModalProps) => {
  const packages = [
    {
      id: "basic",
      name: "Basic",
      price: "TZS 25,000",
      duration: "7 days",
      description: "1 blog feature / 7 days visibility",
      benefits: [
        "1 sponsored blog article",
        "7 days visibility",
        "Basic SEO optimization",
        "Social media promotion"
      ]
    },
    {
      id: "pro",
      name: "Pro",
      price: "TZS 50,000",
      duration: "14 days",
      description: "Blog + Google listing / 14 days",
      benefits: [
        "1 sponsored blog article",
        "Google search ads placement",
        "14 days visibility",
        "Advanced SEO optimization",
        "Social media promotion",
        "Performance analytics"
      ],
      popular: true
    },
    {
      id: "premium",
      name: "Premium",
      price: "TZS 85,000",
      duration: "30 days",
      description: "Blog, Google, and newsletter spot / 30 days",
      benefits: [
        "2 sponsored blog articles",
        "Google search ads placement",
        "Newsletter feature spot",
        "30 days visibility",
        "Premium SEO optimization",
        "Social media promotion",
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
          <DialogTitle>Blog & Google Advertising Packages</DialogTitle>
          <DialogDescription>
            Choose the perfect package to promote your store via sponsored blog articles and Google search ads
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {packages.map((pkg) => (
            <Card key={pkg.id} className={`relative ${pkg.popular ? 'border-green-500 border-2' : ''}`}>
              {pkg.popular && (
                <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-green-500">
                  Most Popular
                </Badge>
              )}
              
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl">{pkg.name}</CardTitle>
                <CardDescription className="text-sm">{pkg.description}</CardDescription>
                <div className="mt-4">
                  <div className="text-3xl font-bold text-green-600">{pkg.price}</div>
                  <div className="text-sm text-gray-500">{pkg.duration} visibility</div>
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="space-y-3 mb-6">
                  {pkg.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{benefit}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  className="w-full bg-green-600 hover:bg-green-700"
                  onClick={() => handleBuyCredit(pkg.id)}
                >
                  Buy Credit
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-700">
            <strong>How it works:</strong> After purchasing, our team will create compelling blog content 
            and set up Google ads to drive targeted traffic to your store. You'll receive detailed 
            performance reports throughout the campaign duration.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BlogGoogleModal;
