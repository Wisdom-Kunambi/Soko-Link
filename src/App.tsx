import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { SidebarProvider } from "@/components/ui/sidebar";
import DashboardLayout from "@/components/DashboardLayout";
import AdminLayout from "@/components/admin/AdminLayout";
import MarketplaceLayout from "@/components/marketplace/MarketplaceLayout";
import StorefrontLayout from "@/components/storefront/StorefrontLayout";

// Import pages
import Index from "./pages/Index";
import Overview from "./pages/Overview";
import Products from "./pages/Products";
import Sales from "./pages/Sales";
import RecordSales from "./pages/RecordSales";
import TrackExpenses from "./pages/TrackExpenses";
import Marketing from "./pages/Marketing";
import Campaigns from "./pages/Campaigns";
import Contacts from "./pages/Contacts";
import Feedback from "./pages/Feedback";
import Academy from "./pages/Academy";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Invoices from "./pages/Invoices";
import Login from "./pages/Login";
import OTPVerification from "./pages/OTPVerification";
import NotFound from "./pages/NotFound";
import Capital from "./pages/Capital";
import Adverts from "./pages/Adverts";
import Affiliate from "./pages/Affiliate";

// Admin pages
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminMarketing from "./pages/admin/AdminMarketing";
import MerchantManagement from "./pages/admin/MerchantManagement";
import Compliance from "./pages/admin/Compliance";
import CustomerManagement from "./pages/admin/CustomerManagement";
import PaymentManagement from "./pages/admin/PaymentManagement";
import CapitalManagement from "./pages/admin/CapitalManagement";
import BankingPartners from "./pages/admin/BankingPartners";
import TelcoPartners from "./pages/admin/TelcoPartners";
import AdminReports from "./pages/admin/AdminReports";
import SupportCenter from "./pages/admin/SupportCenter";
import PlatformHealth from "./pages/admin/PlatformHealth";
import UserManagement from "./pages/admin/UserManagement";
import SystemSettings from "./pages/admin/SystemSettings";
import ProductModeration from "./pages/admin/ProductModeration";

// Marketplace pages
import MarketplaceHome from "./pages/marketplace/MarketplaceHome";
import StoreDirectory from "./pages/marketplace/StoreDirectory";
import ProductDetail from "./pages/marketplace/ProductDetail";
import Cart from "./pages/marketplace/Cart";
import Checkout from "./pages/marketplace/Checkout";
import HelpCenter from "./pages/marketplace/HelpCenter";

// Storefront pages
import StorefrontHome from "./pages/storefront/StorefrontHome";
import StorefrontProducts from "./pages/storefront/StorefrontProducts";
import StorefrontProductDetail from "./pages/storefront/StorefrontProductDetail";
import StorefrontContact from "./pages/storefront/StorefrontContact";

const App = () => (
  <AuthProvider>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Authentication Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/verify-otp" element={<OTPVerification />} />
            
            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<SidebarProvider><AdminLayout><AdminDashboard /></AdminLayout></SidebarProvider>} />
            <Route path="/admin/marketing" element={<SidebarProvider><AdminLayout><AdminMarketing /></AdminLayout></SidebarProvider>} />
            <Route path="/admin/merchants" element={<SidebarProvider><AdminLayout><MerchantManagement /></AdminLayout></SidebarProvider>} />
            <Route path="/admin/compliance" element={<SidebarProvider><AdminLayout><Compliance /></AdminLayout></SidebarProvider>} />
            <Route path="/admin/customers" element={<SidebarProvider><AdminLayout><CustomerManagement /></AdminLayout></SidebarProvider>} />
            <Route path="/admin/payments" element={<SidebarProvider><AdminLayout><PaymentManagement /></AdminLayout></SidebarProvider>} />
            <Route path="/admin/capital" element={<SidebarProvider><AdminLayout><CapitalManagement /></AdminLayout></SidebarProvider>} />
            <Route path="/admin/partners/banking" element={<SidebarProvider><AdminLayout><BankingPartners /></AdminLayout></SidebarProvider>} />
            <Route path="/admin/partners/telco" element={<SidebarProvider><AdminLayout><TelcoPartners /></AdminLayout></SidebarProvider>} />
            <Route path="/admin/reports" element={<SidebarProvider><AdminLayout><AdminReports /></AdminLayout></SidebarProvider>} />
            <Route path="/admin/support" element={<SidebarProvider><AdminLayout><SupportCenter /></AdminLayout></SidebarProvider>} />
            <Route path="/admin/health" element={<SidebarProvider><AdminLayout><PlatformHealth /></AdminLayout></SidebarProvider>} />
            <Route path="/admin/users" element={<SidebarProvider><AdminLayout><UserManagement /></AdminLayout></SidebarProvider>} />
            <Route path="/admin/settings" element={<SidebarProvider><AdminLayout><SystemSettings /></AdminLayout></SidebarProvider>} />
            <Route path="/admin/products" element={<SidebarProvider><AdminLayout><ProductModeration /></AdminLayout></SidebarProvider>} />

            {/* Marketplace Routes */}
            <Route path="/marketplace" element={<MarketplaceLayout><MarketplaceHome /></MarketplaceLayout>} />
            <Route path="/marketplace/stores" element={<MarketplaceLayout><StoreDirectory /></MarketplaceLayout>} />
            <Route path="/marketplace/product/:id" element={<MarketplaceLayout><ProductDetail /></MarketplaceLayout>} />
            <Route path="/marketplace/cart" element={<MarketplaceLayout><Cart /></MarketplaceLayout>} />
            <Route path="/marketplace/checkout" element={<MarketplaceLayout><Checkout /></MarketplaceLayout>} />
            <Route path="/marketplace/help" element={<MarketplaceLayout><HelpCenter /></MarketplaceLayout>} />

            {/* Storefront Routes */}
            <Route path="/shop/:storeName" element={<StorefrontLayout><StorefrontHome /></StorefrontLayout>} />
            <Route path="/shop/:storeName/products" element={<StorefrontLayout><StorefrontProducts /></StorefrontLayout>} />
            <Route path="/shop/:storeName/product/:id" element={<StorefrontLayout><StorefrontProductDetail /></StorefrontLayout>} />
            <Route path="/shop/:storeName/contact" element={<StorefrontLayout><StorefrontContact /></StorefrontLayout>} />

            {/* Main landing page */}
            <Route path="/" element={<MarketplaceLayout><MarketplaceHome /></MarketplaceLayout>} />
            
            {/* Dashboard Routes */}
            <Route path="/overview" element={<SidebarProvider><DashboardLayout><Overview /></DashboardLayout></SidebarProvider>} />
            <Route path="/products" element={<SidebarProvider><DashboardLayout><Products /></DashboardLayout></SidebarProvider>} />
            <Route path="/sales" element={<SidebarProvider><DashboardLayout><Sales /></DashboardLayout></SidebarProvider>} />
            <Route path="/record-sales" element={<SidebarProvider><DashboardLayout><RecordSales /></DashboardLayout></SidebarProvider>} />
            <Route path="/expenses" element={<SidebarProvider><DashboardLayout><TrackExpenses /></DashboardLayout></SidebarProvider>} />
            <Route path="/capital" element={<SidebarProvider><DashboardLayout><Capital /></DashboardLayout></SidebarProvider>} />
            <Route path="/marketing" element={<SidebarProvider><DashboardLayout><Marketing /></DashboardLayout></SidebarProvider>} />
            <Route path="/campaigns" element={<SidebarProvider><DashboardLayout><Campaigns /></DashboardLayout></SidebarProvider>} />
            <Route path="/adverts" element={<SidebarProvider><DashboardLayout><Adverts /></DashboardLayout></SidebarProvider>} />
            <Route path="/affiliate" element={<SidebarProvider><DashboardLayout><Affiliate /></DashboardLayout></SidebarProvider>} />
            <Route path="/contacts" element={<SidebarProvider><DashboardLayout><Contacts /></DashboardLayout></SidebarProvider>} />
            <Route path="/feedback" element={<SidebarProvider><DashboardLayout><Feedback /></DashboardLayout></SidebarProvider>} />
            <Route path="/academy" element={<SidebarProvider><DashboardLayout><Academy /></DashboardLayout></SidebarProvider>} />
            <Route path="/reports" element={<SidebarProvider><DashboardLayout><Reports /></DashboardLayout></SidebarProvider>} />
            <Route path="/settings" element={<SidebarProvider><DashboardLayout><Settings /></DashboardLayout></SidebarProvider>} />
            <Route path="/invoices" element={<SidebarProvider><DashboardLayout><Invoices /></DashboardLayout></SidebarProvider>} />

            {/* 404 Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </AuthProvider>
);

export default App;
