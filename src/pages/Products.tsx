import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Plus, Search, Edit, Trash, Globe, Upload, Info, Share, Eye } from "lucide-react";
import { useForm } from "react-hook-form";
import { useCreateProduct } from "@/hooks/useProducts";
import { CreateProductRequest } from "@/lib/product-api";

const products = [
  {
    id: 1,
    name: "Maize Flour (2kg)",
    category: "Food & Beverages",
    stockQuantity: 50,
    soldQuantity: 30,
    cost: 3000,
    price: 4500,
    status: "In Stock",
    onlineStatus: true,
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 2,
    name: "Cooking Oil (1L)",
    category: "Food & Beverages", 
    stockQuantity: 5,
    soldQuantity: 95,
    cost: 2500,
    price: 3500,
    status: "Low Stock",
    onlineStatus: false,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop&crop=center"
  },
  {
    id: 3,
    name: "Bar Soap Pack",
    category: "Personal Care",
    stockQuantity: 0,
    soldQuantity: 100,
    cost: 1500,
    price: 2200,
    status: "Out of Stock",
    onlineStatus: false,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop&crop=center"
  },
];

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isStoreOnline, setIsStoreOnline] = useState(true);

  const createProductMutation = useCreateProduct();

  const form = useForm({
    defaultValues: {
      name: "",
      description: "",
      category: "",
      quantity: "",
      price: "",
      sku: "",
      barcode: "",
      image: null,
      listOnStore: false,
    },
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      "In Stock": "default",
      "Low Stock": "secondary", 
      "Out of Stock": "destructive"
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants] || "default"}>{status}</Badge>;
  };

  const toggleOnlineStatus = (productId: number) => {
    console.log(`Toggle online status for product ${productId}`);
  };

  const onSubmit = (data: any) => {
    const productData: CreateProductRequest = {
      store_id: 5, // You should get this from user context/auth
      name: data.name,
      description: data.description,
      price: parseFloat(data.price),
      sku: data.sku || undefined,
      barcode: data.barcode || undefined,
      is_online: data.listOnStore,
      stock_qty: parseInt(data.quantity),
      categories: [parseInt(data.category)] // Map category string to ID
    };

    console.log("Creating product:", productData);

    createProductMutation.mutate(productData, {
      onSuccess: () => {
        setIsAddProductOpen(false);
        form.reset();
      }
    });
  };

  const shareStore = () => {
    const storeUrl = "https://sokolink.co.tz/shop/yourstore";
    navigator.clipboard.writeText(storeUrl);
    console.log("Store URL copied to clipboard");
  };

  const shareViaWhatsApp = (url: string) => {
    const message = encodeURIComponent(`Check out this amazing store: ${url}`);
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  const shareViaSMS = (url: string) => {
    const message = encodeURIComponent(`Check out this amazing store: ${url}`);
    window.open(`sms:?body=${message}`, '_blank');
  };

  const previewStore = () => {
    window.open('/shop/ulonda-s-kitchen', '_blank');
  };

  const shareProduct = (productId: number, productName: string) => {
    const productUrl = `https://sokolink.com/shop/ulandas-fashion/product/${productName.toLowerCase().replace(/\s+/g, '-')}`;
    navigator.clipboard.writeText(productUrl);
    console.log(`Product URL copied: ${productUrl}`);
  };

  const shareProductViaWhatsApp = (productId: number, productName: string) => {
    const productUrl = `https://sokolink.com/shop/ulandas-fashion/product/${productName.toLowerCase().replace(/\s+/g, '-')}`;
    const message = encodeURIComponent(`Check out this product: ${productName} - ${productUrl}`);
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  const shareProductViaSMS = (productId: number, productName: string) => {
    const productUrl = `https://sokolink.com/shop/ulandas-fashion/product/${productName.toLowerCase().replace(/\s+/g, '-')}`;
    const message = encodeURIComponent(`Check out this product: ${productName} - ${productUrl}`);
    window.open(`sms:?body=${message}`, '_blank');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Products & Inventory</h1>
          <p className="text-muted-foreground">Manage your inventory and publish to Soko Link marketplace</p>
        </div>
        
        <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
          <DialogTrigger asChild>
            <Button className="w-full sm:w-auto">
              <Plus className="w-4 h-4 mr-2" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
              <DialogDescription>
                Add a new product to your inventory. You can choose to list it on your online store immediately.
              </DialogDescription>
            </DialogHeader>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Product Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter product name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Describe your product..."
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Category *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="3">Food & Beverages</SelectItem>
                            <SelectItem value="4">Personal Care</SelectItem>
                            <SelectItem value="5">Electronics</SelectItem>
                            <SelectItem value="6">Clothing</SelectItem>
                            <SelectItem value="7">Home & Garden</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Quantity in Stock *</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            placeholder="0"
                            min="0"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="sku"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>SKU</FormLabel>
                        <FormControl>
                          <Input placeholder="LAP12345" {...field} />
                        </FormControl>
                        <FormDescription>
                          Stock Keeping Unit (optional)
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="barcode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Barcode</FormLabel>
                        <FormControl>
                          <Input placeholder="1234567890123" {...field} />
                        </FormControl>
                        <FormDescription>
                          Product barcode (optional)
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price (TSh) *</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          placeholder="0.00" 
                          min="0"
                          step="0.01"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="image"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Upload Image</FormLabel>
                      <FormControl>
                        <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                          <Upload className="mx-auto h-12 w-12 text-muted-foreground/50" />
                          <div className="mt-2">
                            <Button type="button" variant="outline" size="sm">
                              Choose Image
                            </Button>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            PNG, JPG up to 5MB
                          </p>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="listOnStore"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          List this product on my online store
                        </FormLabel>
                        <FormDescription className="flex items-center gap-2">
                          <Info className="h-4 w-4" />
                          You can always make this product public later from the Marketplace toggle.
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />

                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsAddProductOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createProductMutation.isPending}>
                    {createProductMutation.isPending ? "Adding..." : "Add Product"}
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">In your inventory</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Published Online</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">1</div>
            <p className="text-xs text-muted-foreground">Live on marketplace</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">1</div>
            <p className="text-xs text-muted-foreground">Needs restocking</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">TSh 357,500</div>
            <p className="text-xs text-muted-foreground">Inventory worth</p>
          </CardContent>
        </Card>
      </div>

      {/* Global Store Toggle */}
      <Card className={`border-2 ${isStoreOnline ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <div>
              <h3 className={`text-lg font-semibold ${isStoreOnline ? 'text-green-800' : 'text-gray-700'}`}>
                Soko Link Marketplace
              </h3>
              <p className={`text-sm ${isStoreOnline ? 'text-green-700' : 'text-gray-600'}`}>
                Your online store: <a href="https://sokolink.co.tz/shop/yourstore" target="_blank" rel="noopener noreferrer" className="underline hover:no-underline">sokolink.co.tz/shop/yourstore</a>
              </p>
              <p className={`text-sm ${isStoreOnline ? 'text-green-600' : 'text-gray-500'} mt-1`}>
                Use the toggle switches below to instantly publish/unpublish products online
              </p>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <Switch
                    checked={isStoreOnline}
                    onCheckedChange={setIsStoreOnline}
                    className="data-[state=checked]:bg-green-600"
                  />
                  <div>
                    <p className={`text-sm font-medium ${isStoreOnline ? 'text-green-700' : 'text-gray-600'}`}>
                      {isStoreOnline ? 'Online Store is Live' : 'Online Store is Offline'}
                    </p>
                    <p className={`text-xs ${isStoreOnline ? 'text-green-600' : 'text-gray-500'}`}>
                      {isStoreOnline ? 'Customers can browse and buy' : 'Store is hidden from public'}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="outline" className="flex items-center gap-2">
                            <Share className="h-4 w-4" />
                            Share Store
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-48">
                          <div className="space-y-2">
                            <p className="text-sm font-medium">Share Store</p>
                            <div className="space-y-1">
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="w-full justify-start"
                                onClick={() => shareViaWhatsApp("https://sokolink.co.tz/shop/yourstore")}
                              >
                                WhatsApp
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="w-full justify-start"
                                onClick={() => shareViaSMS("https://sokolink.co.tz/shop/yourstore")}
                              >
                                SMS
                              </Button>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="w-full justify-start"
                                onClick={shareStore}
                              >
                                Copy Link
                              </Button>
                            </div>
                          </div>
                        </PopoverContent>
                      </Popover>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Share your store link</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" className="flex items-center gap-2" onClick={previewStore}>
                        <Eye className="h-4 w-4" />
                        Preview Store
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Preview your live store</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
          <CardDescription>Filter and search your products</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="food">Food & Beverages</SelectItem>
                <SelectItem value="personal-care">Personal Care</SelectItem>
                <SelectItem value="electronics">Electronics</SelectItem>
                <SelectItem value="clothing">Clothing</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={stockFilter} onValueChange={setStockFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Stock level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stock Levels</SelectItem>
                <SelectItem value="in-stock">In Stock</SelectItem>
                <SelectItem value="low-stock">Low Stock</SelectItem>
                <SelectItem value="out-of-stock">Out of Stock</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <CardTitle>Product Inventory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-20">Image</TableHead>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Stock Qty</TableHead>
                  <TableHead>Sold Qty</TableHead>
                  <TableHead>Price (TSh)</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Product on/off line</TableHead>
                  <TableHead>Share</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell>{product.stockQuantity}</TableCell>
                    <TableCell>{product.soldQuantity}</TableCell>
                    <TableCell>{product.price.toLocaleString()}</TableCell>
                    <TableCell>{getStatusBadge(product.status)}</TableCell>
                    <TableCell>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="flex items-center space-x-2">
                              <Switch
                                checked={product.onlineStatus}
                                onCheckedChange={() => toggleOnlineStatus(product.id)}
                                disabled={product.stockQuantity === 0}
                              />
                              <span className={`text-xs font-medium ${
                                product.onlineStatus ? "text-green-600" : "text-gray-500"
                              }`}>
                                {product.onlineStatus ? "Live" : "Offline"}
                              </span>
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Switch ON to list this product on your online store and Soko Link marketplace.</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </TableCell>
                    <TableCell>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Popover>
                              <PopoverTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <Share className="w-4 h-4" />
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-48">
                                <div className="space-y-2">
                                  <p className="text-sm font-medium">Share Product</p>
                                  <div className="space-y-1">
                                    <Button 
                                      variant="ghost" 
                                      size="sm" 
                                      className="w-full justify-start"
                                      onClick={() => shareProductViaWhatsApp(product.id, product.name)}
                                    >
                                      WhatsApp
                                    </Button>
                                    <Button 
                                      variant="ghost" 
                                      size="sm" 
                                      className="w-full justify-start"
                                      onClick={() => shareProductViaSMS(product.id, product.name)}
                                    >
                                      SMS
                                    </Button>
                                    <Button 
                                      variant="ghost" 
                                      size="sm" 
                                      className="w-full justify-start"
                                      onClick={() => shareProduct(product.id, product.name)}
                                    >
                                      Copy Link
                                    </Button>
                                  </div>
                                </div>
                              </PopoverContent>
                            </Popover>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Share this product link</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Products;
