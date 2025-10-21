
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Star, ShoppingCart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const StorefrontProducts = () => {
  const { storeName } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [category, setCategory] = useState("");
  const { toast } = useToast();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://api.sokolink.store/api/v1/products?page=1")
      .then((res) => res.json())
      .then((data) => {
        console.log("API response:", data.message);
        console.log("API response:", data.data.data);
        // find where the product list actually is
        const productsArray =
          Array.isArray(data.data.data)
            ? data.data.data
            : [];

        setProducts(productsArray);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const addToCart = (productName: string) => {
    toast({
      title: "Added to Cart",
      description: `${productName} has been added to your cart`,
    });
  };

  const pproducts = [
    { 
      id: 1, 
      name: "Luna Beats T-Shirt - Black", 
      price: 35000, 
      category: "ALEX", 
      rating: 4.9, 
      inStock: false, 
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop&crop=center" 
    },
    { 
      id: 2, 
      name: "Luna Beats Hoodie - Blue", 
      price: 65000, 
      category: "MAYA", 
      rating: 4.8, 
      inStock: false, 
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=300&fit=crop&crop=center" 
    },
    { 
      id: 3, 
      name: "Midnight Dreams Album Vinyl", 
      price: 45000, 
      category: "JORDAN", 
      rating: 4.9, 
      inStock: true, 
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&crop=center" 
    },
    { 
      id: 4, 
      name: "Luna Beats Cap - Red", 
      price: 25000, 
      category: "ZARA", 
      rating: 4.7, 
      inStock: true, 
      image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=300&fit=crop&crop=center" 
    },
    { 
      id: 5, 
      name: "Beats Kids T-Shirt", 
      price: 20000, 
      category: "BEATS KIDS", 
      rating: 4.6, 
      inStock: true, 
      image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&h=300&fit=crop&crop=center" 
    },
    { 
      id: 6, 
      name: "Concert Poster - Signed", 
      price: 15000, 
      category: "EVENTS", 
      rating: 4.8, 
      inStock: true, 
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&crop=center" 
    },
  ];

  const categories = ["All", "ALEX", "MAYA", "EVENTS", "JORDAN", "ZARA", "BEATS KIDS"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-400 via-teal-300 to-blue-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4 text-white">All Products</h1>
          
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/90 backdrop-blur-sm"
              />
            </div>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full md:w-48 bg-white/90 backdrop-blur-sm">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat.toLowerCase()}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48 bg-white/90 backdrop-blur-sm">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="name">Name A-Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card key={product.id} className="bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300">
              <CardContent className="p-4">
                <div className="relative">
                  {product.stock_qty < 1 && (
                    <Badge className="absolute top-2 left-2 z-10 bg-red-500 text-white">
                      Sold out
                    </Badge>
                  )}
                  <div className="w-full h-48 rounded-lg mb-4 overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                <Badge variant="outline" className="mb-2 text-xs">
                  {product.category.name}
                </Badge>
                
                <h3 className="font-semibold mb-2 text-gray-900">{product.name}</h3>
                
                <div className="flex items-center gap-1 mb-3">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm text-gray-600">{product.rating}</span>
                </div>
                
                <div className="flex items-center justify-between mb-3">
                  <span className="font-bold text-lg text-gray-900">TSh {product.price.toLocaleString()}</span>
                  {product.stock_qty > 0 ? (
                    <span className="text-green-600 text-sm">In Stock</span>
                  ) : (
                    <span className="text-red-600 text-sm">Out of Stock</span>
                  )}
                </div>
                
                <div className="space-y-2">
                  <Link to={`/shop/${storeName}/product/${product.slug}`}>
                    <Button variant="outline" className="w-full">
                      View Details
                    </Button>
                  </Link>
                  {product.inStock && (
                    <Button 
                      className="w-full bg-teal-600 hover:bg-teal-700"
                      onClick={() => addToCart(product.name)}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </div>
  );
};

export default StorefrontProducts;
