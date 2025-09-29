
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, DollarSign, ArrowDown, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

export function QuickActions() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const actions = [
    {
      title: t('overview.addProducts'),
      icon: Plus,
      action: () => navigate('/products'),
      color: "bg-green-600 hover:bg-green-700"
    },
    {
      title: t('overview.recordSales'),
      icon: DollarSign,
      action: () => navigate('/sales'),
      color: "bg-blue-600 hover:bg-blue-700"
    },
    {
      title: t('overview.addExpenses'),
      icon: ArrowDown,
      action: () => navigate('/expenses'),
      color: "bg-red-600 hover:bg-red-700"
    },
    {
      title: t('overview.addContests'),
      icon: Users,
      action: () => navigate('/contacts'),
      color: "bg-purple-600 hover:bg-purple-700"
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('overview.quickActions')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {actions.map((action, index) => (
            <Button
              key={index}
              onClick={action.action}
              className={`${action.color} text-white h-20 flex-col gap-2`}
              variant="default"
            >
              <action.icon className="w-6 h-6" />
              <span className="text-xs text-center">{action.title}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
