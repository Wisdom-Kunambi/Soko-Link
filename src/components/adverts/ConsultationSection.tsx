
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const ConsultationSection = () => {
  return (
    <Card className="bg-gray-50">
      <CardContent className="p-6">
        <div className="text-center space-y-2">
          <h3 className="text-lg font-semibold">Need help choosing the right advertising channel?</h3>
          <p className="text-gray-600">Our advertising specialists can help you create a custom strategy.</p>
          <Button variant="outline" className="mt-4">
            Schedule Consultation
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ConsultationSection;
