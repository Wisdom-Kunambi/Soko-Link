import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { ArrowUpRight, ArrowDownRight, TrendingUp, DollarSign, ShoppingBag, Users, MessageSquare, Plus, Eye, Share, Copy, ExternalLink } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Overview = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isProductDialogOpen, setIsProductDialogOpen] = useState(false);
  const [isSaleDialogOpen, setIsSaleDialogOpen] = useState(false);
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
  const [isStoreOnline, setIsStoreOnline] = useState(true);

  // Form states
  const [productForm, setProductForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    description: ""
  });

  const [saleForm, setSaleForm] = useState({
    product: "",
    quantity: "",
    customer: "",
    paymentMethod: ""
  });

  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    email: "",
    type: "",
    address: ""
  });

  const storeUrl = "sokolink.co.tz/shop/yourstore";

  const handleStoreToggle = (checked: boolean) => {
    setIsStoreOnline(checked);
    toast({
      title: checked ? "Store is now Live" : "Store is now Offline",
      description: checked 
        ? "Customers can now browse and buy from your store" 
        : "Your store is temporarily unavailable to customers",
    });
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(`https://${storeUrl}`);
    toast({
      title: "Store URL copied!",
      description: "The store link has been copied to your clipboard",
    });
  };

  const handlePreviewStore = () => {
    window.open('/shop/ulonda-s-kitchen', '_blank');
  };

  const handleShare = (method: string) => {
    const url = `https://${storeUrl}`;
    const message = "Check out my store on Soko Link!";
    
    switch (method) {
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(message + ' ' + url)}`, '_blank');
        break;
      case 'sms':
        window.open(`sms:?body=${encodeURIComponent(message + ' ' + url)}`, '_blank');
        break;
      case 'copy':
        handleCopyUrl();
        break;
    }
    setIsShareDialogOpen(false);
  };

  // Form handlers
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Product added:', productForm);
    setIsProductDialogOpen(false);
    setProductForm({ name: "", category: "", price: "", stock: "", description: "" });
  };

  const handleSaleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Sale recorded:', saleForm);
    setIsSaleDialogOpen(false);
    setSaleForm({ product: "", quantity: "", customer: "", paymentMethod: "" });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact added:', contactForm);
    setIsContactDialogOpen(false);
    setContactForm({ name: "", phone: "", email: "", type: "", address: "" });
  };

  // Sample data for charts
  const salesData = [
    { name: 'Jan', sales: 4000, expenses: 2400 },
    { name: 'Feb', sales: 3000, expenses: 1398 },
    { name: 'Mar', sales: 2000, expenses: 9800 },
    { name: 'Apr', sales: 2780, expenses: 3908 },
    { name: 'May', sales: 1890, expenses: 4800 },
    { name: 'Jun', sales: 2390, expenses: 3800 },
  ];

  const categoryData = [
    { name: 'Electronics', value: 400, color: '#0088FE' },
    { name: 'Clothing', value: 300, color: '#00C49F' },
    { name: 'Food', value: 300, color: '#FFBB28' },
    { name: 'Other', value: 200, color: '#FF8042' },
  ];

  const quickActions = [
    { title: "Add Product", icon: Plus, action: () => setIsProductDialogOpen(true), description: "Add new inventory" },
    { title: "Record Sale", icon: DollarSign, action: () => setIsSaleDialogOpen(true), description: "Log a new sale" },
    { title: "Add Contacts", icon: Users, action: () => setIsContactDialogOpen(true), description: "Add customer/supplier" },
    { title: "View Reports", icon: Eye, link: "/reports", description: "Analyze performance" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('overview.title')}</h1>
          <p className="text-muted-foreground">{t('overview.subtitle')}</p>
        </div>
      </div>

      {/* Store Visibility Status Section */}
      <Card className="bg-green-50 border-green-200">
        <CardContent className="p-6">
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-green-800">Soko Link Marketplace</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-green-700">Your online store:</span>
                <button
                  onClick={handleCopyUrl}
                  className="text-sm text-blue-600 hover:text-blue-800 underline flex items-center gap-1"
                >
                  {storeUrl}
                  <Copy className="w-3 h-3" />
                </button>
              </div>
              <p className="text-sm text-green-600 mt-2">
                Use the toggle switches below to instantly publish/unpublish products online
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-3">
                  <Switch
                    checked={isStoreOnline}
                    onCheckedChange={handleStoreToggle}
                    className="data-[state=checked]:bg-green-600"
                  />
                  <div>
                    <p className="font-medium text-green-800">Online Store is Live</p>
                    <p className="text-sm text-green-600">
                      {isStoreOnline ? "Customers can browse and buy" : "Store is currently offline"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  onClick={() => setIsShareDialogOpen(true)}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 border-green-300 text-green-700 hover:bg-green-100"
                >
                  <Share className="w-4 h-4" />
                  Share Store
                </Button>
                <Button
                  onClick={handlePreviewStore}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 border-green-300 text-green-700 hover:bg-green-100"
                >
                  <Eye className="w-4 h-4" />
                  Preview Store
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>{t('overview.quickActions')}</CardTitle>
          <CardDescription>{t('overview.quickActionsDesc')}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action) => (
              action.link ? (
                <Link key={action.title} to={action.link}>
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <action.icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{action.title}</h3>
                          <p className="text-sm text-muted-foreground">{action.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ) : (
                <Card key={action.title} className="hover:shadow-md transition-shadow cursor-pointer" onClick={action.action}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <action.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{action.title}</h3>
                        <p className="text-sm text-muted-foreground">{action.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">{t('overview.totalSales')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">TSh 45,231</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <ArrowUpRight className="w-4 h-4 text-green-500 mr-1" />
              +20.1% {t('overview.fromLastMonth')}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">{t('overview.expenses')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">TSh 12,421</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <ArrowDownRight className="w-4 h-4 text-red-500 mr-1" />
              +4.2% {t('overview.fromLastMonth')}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">{t('overview.products')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">254</div>
            <div className="text-xs text-muted-foreground">{t('overview.inInventory')}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">{t('overview.customers')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,429</div>
            <div className="flex items-center text-xs text-muted-foreground">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              +12% {t('overview.newThisMonth')}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t('overview.salesTrend')}</CardTitle>
            <CardDescription>{t('overview.salesTrendDesc')}</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="sales" stroke="#8884d8" strokeWidth={2} />
                <Line type="monotone" dataKey="expenses" stroke="#82ca9d" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('overview.topCategories')}</CardTitle>
            <CardDescription>{t('overview.topCategoriesDesc')}</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t('overview.recentSales')}</CardTitle>
            <CardDescription>{t('overview.recentSalesDesc')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { customer: "John Doe", amount: "TSh 1,200", product: "Product A", status: "completed" },
              { customer: "Jane Smith", amount: "TSh 850", product: "Product B", status: "pending" },
              { customer: "Mike Johnson", amount: "TSh 2,100", product: "Product C", status: "completed" },
            ].map((sale, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{sale.customer}</p>
                  <p className="text-sm text-muted-foreground">{sale.product}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{sale.amount}</p>
                  <Badge variant={sale.status === "completed" ? "default" : "secondary"}>
                    {sale.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t('overview.lowStock')}</CardTitle>
            <CardDescription>{t('overview.lowStockDesc')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { name: "Product X", stock: 5, threshold: 10 },
              { name: "Product Y", stock: 2, threshold: 15 },
              { name: "Product Z", stock: 8, threshold: 20 },
            ].map((product, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">{product.name}</span>
                  <span className="text-sm text-muted-foreground">
                    {product.stock}/{product.threshold}
                  </span>
                </div>
                <Progress value={(product.stock / product.threshold) * 100} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Share Store Dialog */}
      <Dialog open={isShareDialogOpen} onOpenChange={setIsShareDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Share Your Store</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Store Link:</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono">{storeUrl}</span>
                <Button onClick={() => handleShare('copy')} size="sm" variant="outline">
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button onClick={() => handleShare('whatsapp')} className="flex items-center gap-2 bg-green-600 hover:bg-green-700">
                <MessageSquare className="w-4 h-4" />
                WhatsApp
              </Button>
              <Button onClick={() => handleShare('sms')} variant="outline" className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                SMS
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Product Dialog */}
      <Dialog open={isProductDialogOpen} onOpenChange={setIsProductDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleProductSubmit} className="space-y-4">
            <div>
              <Label htmlFor="productName">Product Name</Label>
              <Input
                id="productName"
                value={productForm.name}
                onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                required
              />
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <Select value={productForm.category} onValueChange={(value) => setProductForm({...productForm, category: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="electronics">Electronics</SelectItem>
                  <SelectItem value="clothing">Clothing</SelectItem>
                  <SelectItem value="food">Food</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="price">Price (TSh)</Label>
                <Input
                  id="price"
                  type="number"
                  value={productForm.price}
                  onChange={(e) => setProductForm({...productForm, price: e.target.value})}
                  required
                />
              </div>
              <div>
                <Label htmlFor="stock">Stock Quantity</Label>
                <Input
                  id="stock"
                  type="number"
                  value={productForm.stock}
                  onChange={(e) => setProductForm({...productForm, stock: e.target.value})}
                  required
                />
              </div>
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={productForm.description}
                onChange={(e) => setProductForm({...productForm, description: e.target.value})}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setIsProductDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add Product</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Record Sale Dialog */}
      <Dialog open={isSaleDialogOpen} onOpenChange={setIsSaleDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Record New Sale</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="saleProduct">Product</Label>
              <Select value={saleForm.product} onValueChange={(value) => setSaleForm({...saleForm, product: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select product" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="product1">Product A</SelectItem>
                  <SelectItem value="product2">Product B</SelectItem>
                  <SelectItem value="product3">Product C</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                value={saleForm.quantity}
                onChange={(e) => setSaleForm({...saleForm, quantity: e.target.value})}
                required
              />
            </div>
            <div>
              <Label htmlFor="customer">Customer Name</Label>
              <Input
                id="customer"
                value={saleForm.customer}
                onChange={(e) => setSaleForm({...saleForm, customer: e.target.value})}
              />
            </div>
            <div>
              <Label>Payment Method</Label>
              <RadioGroup value={saleForm.paymentMethod} onValueChange={(value) => setSaleForm({...saleForm, paymentMethod: value})}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="cash" id="cash" />
                  <Label htmlFor="cash">Cash</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="mobile" id="mobile" />
                  <Label htmlFor="mobile">Mobile Transaction</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="bank" id="bank" />
                  <Label htmlFor="bank">Bank Transfer</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setIsSaleDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Record Sale</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Add Contact Dialog */}
      <Dialog open={isContactDialogOpen} onOpenChange={setIsContactDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add New Contact</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div>
              <Label htmlFor="contactName">Name</Label>
              <Input
                id="contactName"
                value={contactForm.name}
                onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                required
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={contactForm.phone}
                onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                required
              />
            </div>
            <div>
              <Label htmlFor="contactEmail">Email</Label>
              <Input
                id="contactEmail"
                type="email"
                value={contactForm.email}
                onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
              />
            </div>
            <div>
              <Label>Contact Type</Label>
              <RadioGroup value={contactForm.type} onValueChange={(value) => setContactForm({...contactForm, type: value})}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="customer" id="customer" />
                  <Label htmlFor="customer">Customer</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="supplier" id="supplier" />
                  <Label htmlFor="supplier">Supplier</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="other" id="other" />
                  <Label htmlFor="other">Other</Label>
                </div>
              </RadioGroup>
            </div>
            <div>
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                value={contactForm.address}
                onChange={(e) => setContactForm({...contactForm, address: e.target.value})}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setIsContactDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Add Contact</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Overview;
