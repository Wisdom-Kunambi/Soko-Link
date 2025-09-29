
import { 
  CheckCircle,
  ShoppingCart,
  MessageSquare,
  AlertTriangle,
  LucideIcon
} from "lucide-react";

// TypeScript interfaces
export interface OverviewMetrics {
  revenue: string;
  totalSales: string;
  activeProducts: string;
  activeInfluencers: string;
}

export interface Activity {
  type: "approved" | "sale" | "review" | "alert";
  title: string;
  description: string;
  time: string;
  icon: LucideIcon;
}

export interface SalesDataPoint {
  date: string;
  value: number;
}

export interface Influencer {
  name: string;
  sales: number;
}

export interface TopProduct {
  name: string;
  sales: number;
}

export interface Product {
  id: string;
  name: string;
  price: string;
  inventory: number;
  category: string;
  influencers: number;
  sales: number;
  status: "Active" | "Under Review" | "Low Stock";
}

// Data exports with proper typing
export const overviewMetrics: OverviewMetrics = {
  revenue: "12,950,000",
  totalSales: "876",
  activeProducts: "42",
  activeInfluencers: "15"
};

export const recentActivities: Activity[] = [
  {
    type: "approved",
    title: "Product Approved",
    description: "Your 'Premium Headphones' listing is now live",
    time: "Just now",
    icon: CheckCircle
  },
  {
    type: "sale",
    title: "New Sale",
    description: "5 units of 'Smart Watch' were purchased",
    time: "1 hour ago",
    icon: ShoppingCart
  },
  {
    type: "review",
    title: "Product Review",
    description: "Bluetooth Speaker listing is under review",
    time: "3 hours ago",
    icon: MessageSquare
  },
  {
    type: "alert",
    title: "Inventory Alert",
    description: "Wese Tickets is low on stock (5 items left)",
    time: "5 hours ago",
    icon: AlertTriangle
  }
];

export const salesData: SalesDataPoint[] = [
  { date: "02/5", value: 45000 },
  { date: "05/5", value: 120000 },
  { date: "10/5", value: 180000 },
  { date: "15/5", value: 95000 }
];

export const topInfluencers: Influencer[] = [
  { name: "Hamisi Baraka", sales: 380 },
  { name: "Cicia Mwamulima", sales: 360 },
  { name: "Abdul Jafari", sales: 270 },
  { name: "Emmanuel", sales: 320 },
  { name: "Maria Kimunya", sales: 200 }
];

export const topProducts: TopProduct[] = [
  { name: "Smart watch", sales: 480000 },
  { name: "Bluetooth Speaker", sales: 520000 },
  { name: "Nike Sneakers", sales: 380000 },
  { name: "Laptop Backpack", sales: 420000 },
  { name: "Phone Case", sales: 120000 }
];

export const products: Product[] = [
  {
    id: "PRD001",
    name: "Premium Headphones",
    price: "250,000",
    inventory: 45,
    category: "Electronics",
    influencers: 5,
    sales: 128,
    status: "Active"
  },
  {
    id: "PRD002",
    name: "Smart Watch",
    price: "75,000",
    inventory: 32,
    category: "Electronics",
    influencers: 2,
    sales: 95,
    status: "Active"
  },
  {
    id: "PRD003",
    name: "Bluetooth Speaker",
    price: "382,000",
    inventory: 18,
    category: "Electronics",
    influencers: 0,
    sales: 0,
    status: "Under Review"
  },
  {
    id: "PRD004",
    name: "Phone Case Pro",
    price: "15,000",
    inventory: 5,
    category: "Accessories",
    influencers: 18,
    sales: 295,
    status: "Low Stock"
  },
  {
    id: "PRD005",
    name: "Wese Tickets",
    price: "20,000",
    inventory: 20,
    category: "Events",
    influencers: 50,
    sales: 480,
    status: "Low Stock"
  }
];

export const getStatusBadge = (status: Product["status"]): string => {
  switch (status) {
    case "Active":
      return "bg-green-100 text-green-800";
    case "Under Review":
      return "bg-yellow-100 text-yellow-800";
    case "Low Stock":
      return "bg-red-100 text-red-800";
    default:
      return "";
  }
};

export const getActivityIcon = (IconComponent: LucideIcon, type: Activity["type"]) => {
  let iconColor = "text-gray-500";
  switch (type) {
    case "approved":
      iconColor = "text-green-500";
      break;
    case "sale":
      iconColor = "text-blue-500";
      break;
    case "review":
      iconColor = "text-yellow-500";
      break;
    case "alert":
      iconColor = "text-red-500";
      break;
  }
  return { IconComponent, iconColor };
};
