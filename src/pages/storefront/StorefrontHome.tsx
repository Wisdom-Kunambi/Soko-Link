import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Star, ShoppingCart, MapPin, Users, Search, Heart, Share, Plus, Minus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const StorefrontHome = () => {
  const { storeName } = useParams();
  const { toast } = useToast();
  const [isFollowing, setIsFollowing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [productQuantities, setProductQuantities] = useState<Record<number, number>>({});

  // Get store info dynamically based on storeName
  const getStoreInfo = (storeName: string | undefined) => {
    if (storeName?.includes('ulonda')) {
      return {
        name: "Ulonda's Kitchenz",
        description: "Authentic Tanzanian cuisine and traditional spices. We bring you the finest ingredients and ready-to-cook meals that celebrate our rich culinary heritage. Fresh, natural, and full of flavor.",
        rating: 4.8,
        reviews: 287,
        location: "Dar es Salaam, Tanzania",
        followers: 2450
      };
    }
    if (storeName?.includes('ntilie')) {
      return {
        name: "Ntilie Electronics",
        description: "Your trusted electronics store in Mwanza. We offer the latest smartphones, computers, and electronic accessories at competitive prices. Quality products with reliable customer service.",
        rating: 4.6,
        reviews: 132,
        location: "Posta, Mwanza",
        followers: 1540
      };
    }
    // Default fallback
    return {
      name: "Store Name",
      description: "Welcome to our store! We offer quality products and excellent customer service.",
      rating: 4.5,
      reviews: 0,
      location: "Tanzania",
      followers: 0
    };
  };

  const storeInfo = getStoreInfo(storeName);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    toast({
      title: isFollowing ? "Unfollowed" : "Following",
      description: isFollowing 
        ? `You've unfollowed ${storeInfo.name}` 
        : "You'll be notified when new products are added or restocked",
    });
  };

  const handleShareStore = () => {
    const storeUrl = `sokolink.com/shop/${storeName}`;
    const shareText = `Check out ${storeInfo.name} on Soko Link! ${storeUrl}`;
    
    if (navigator.share) {
      navigator.share({
        title: storeInfo.name,
        text: shareText,
        url: storeUrl,
      });
    } else {
      navigator.clipboard.writeText(storeUrl);
      toast({
        title: "Link Copied",
        description: "Store link has been copied to clipboard",
      });
    }
  };

  const handleShareProduct = (productId: number, productName: string) => {
    const productUrl = `sokolink.com/shop/${storeName}/product/${productId}`;
    const shareText = `Check out ${productName} at ${storeInfo.name}! ${productUrl}`;
    
    if (navigator.share) {
      navigator.share({
        title: productName,
        text: shareText,
        url: productUrl,
      });
    } else {
      navigator.clipboard.writeText(productUrl);
      toast({
        title: "Link Copied",
        description: "Product link has been copied to clipboard",
      });
    }
  };

  const updateQuantity = (productId: number, change: number) => {
    setProductQuantities(prev => {
      const currentQty = prev[productId] || 1;
      const newQty = Math.max(1, currentQty + change);
      return { ...prev, [productId]: newQty };
    });
  };

  const addToCart = (productId: number, productName: string) => {
    const quantity = productQuantities[productId] || 1;
    toast({
      title: "Added to Cart",
      description: `${quantity}x ${productName} has been added to your cart`,
    });
  };

  // Sample products - would be dynamic based on store
  const products = [
    { 
      id: 1, 
      name: "Premium Maize Flour 2kg", 
      description: "Locally sourced premium maize flour, perfect for ugali and chapati",
      price: 4500, 
      originalPrice: 5000,
      rating: 4.7, 
      reviews: 23,
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop&crop=center",
      category: "grains",
      inStock: true,
      stock: 45
    },
    { 
      id: 2, 
      name: "Coconut Curry Spice Mix", 
      description: "Authentic blend of spices for traditional coconut curry",
      price: 3200, 
      originalPrice: null,
      rating: 4.9, 
      reviews: 67,
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop&crop=center",
      category: "spices",
      inStock: true,
      stock: 30
    },
    { 
      id: 3, 
      name: "Cassava Chips 500g", 
      description: "Crispy cassava chips, a healthy snack option",
      price: 2800, 
      originalPrice: 3200,
      rating: 4.5, 
      reviews: 34,
      image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=300&fit=crop&crop=center",
      category: "snacks",
      inStock: false,
      stock: 0
    },
    { 
      id: 4, 
      name: "Baobab Fruit Powder 200g", 
      description: "Nutrient-rich baobab powder, perfect for smoothies",
      price: 8500, 
      originalPrice: null,
      rating: 4.8, 
      reviews: 19,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&crop=center",
      category: "health",
      inStock: true,
      stock: 12
    },
    { 
      id: 5, 
      name: "Pilau Spice Blend", 
      description: "Traditional spice mix for authentic Tanzanian pilau",
      price: 2500, 
      originalPrice: null,
      rating: 4.6, 
      reviews: 45,
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop&crop=center",
      category: "spices",
      inStock: true,
      stock: 25
    },
    { 
      id: 6, 
      name: "Plantain Chips 300g", 
      description: "Sweet and crispy plantain chips",
      price: 3500, 
      originalPrice: 4000,
      rating: 4.4, 
      reviews: 28,
      image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=300&fit=crop&crop=center",
      category: "snacks",
      inStock: true,
      stock: 18
    }
  ];

  const relatedProducts = [
    { 
      id: 7, 
      name: "Mchicha Seeds 100g", 
      description: "Organic mchicha seeds for growing your own vegetables",
      price: 1500, 
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop&crop=center",
      inStock: true
    },
    { 
      id: 8, 
      name: "Tamarind Paste 250g", 
      description: "Pure tamarind paste for authentic flavor",
      price: 4200, 
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&h=300&fit=crop&crop=center",
      inStock: true
    },
    { 
      id: 9, 
      name: "Cashew Nuts 500g", 
      description: "Premium cashew nuts from Mtwara region",
      price: 12000, 
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=400&h=300&fit=crop&crop=center",
      inStock: true
    }
  ];

  const customerReviews = [
    {
      id: 1,
      name: "Fatma M.",
      rating: 5,
      comment: "Best maize flour I've ever bought! The quality is exceptional and the ugali comes out perfect every time. Will definitely order again.",
      date: "2 weeks ago",
      verified: true
    },
    {
      id: 2,
      name: "John K.",
      rating: 4,
      comment: "Great spices! The coconut curry blend made my curry taste just like my grandmother's. Fast delivery too.",
      date: "1 month ago",
      verified: true
    },
    {
      id: 3,
      name: "Amina S.",
      rating: 5,
      comment: "Ulonda's Kitchen never disappoints. The baobab powder is pure and fresh. My smoothies taste amazing!",
      date: "3 weeks ago",
      verified: true
    },
    {
      id: 4,
      name: "Peter L.",
      rating: 4,
      comment: "Authentic Tanzanian products at reasonable prices. The plantain chips are addictive! My kids love them.",
      date: "1 week ago",
      verified: true
    }
  ];

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "grains", label: "Grains & Flour" },
    { value: "spices", label: "Spices & Seasonings" },
    { value: "snacks", label: "Snacks" },
    { value: "health", label: "Health Foods" }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Store Info Panel */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <div className="text-center md:text-left">
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{storeInfo.name}</h1>
                  
                  <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{storeInfo.rating}</span>
                    </div>
                    <span className="text-gray-500">({storeInfo.reviews} reviews)</span>
                  </div>

                  <div className="flex items-center justify-center md:justify-start gap-1 mb-3">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-600">{storeInfo.location}</span>
                  </div>

                  <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-green-600 font-medium">Open - 24/7</span>
                  </div>

                  <div className="flex items-center justify-center md:justify-start gap-1 mb-4">
                    <Users className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-600">{storeInfo.followers.toLocaleString()} followers</span>
                  </div>

                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                    {storeInfo.description}
                  </p>

                  <div className="space-y-3">
                    <Button 
                      onClick={handleFollow}
                      className={`w-full ${isFollowing 
                        ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' 
                        : 'bg-blue-600 hover:bg-blue-700'
                      }`}
                      variant={isFollowing ? "outline" : "default"}
                    >
                      <Heart className={`w-4 h-4 mr-2 ${isFollowing ? 'fill-current' : ''}`} />
                      {isFollowing ? 'Following' : 'Follow Store'}
                    </Button>

                    <Button 
                      onClick={handleShareStore}
                      variant="outline"
                      className="w-full"
                    >
                      <Share className="w-4 h-4 mr-2" />
                      Share Store
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Products Section */}
          <div className="lg:col-span-2">
            {/* Search and Filter Bar */}
            <div className="mb-6 space-y-4 md:space-y-0 md:flex md:gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Products Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="relative mb-4">
                      {!product.inStock && (
                        <Badge className="absolute top-2 left-2 z-10 bg-red-500 text-white">
                          Sold Out
                        </Badge>
                      )}
                      <Button
                        onClick={() => handleShareProduct(product.id, product.name)}
                        variant="ghost"
                        size="sm"
                        className="absolute top-2 right-2 z-10 h-8 w-8 p-0 bg-white/80 hover:bg-white"
                      >
                        <Share className="w-4 h-4" />
                      </Button>
                      <div className="w-full h-48 rounded-lg overflow-hidden">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    
                    <h3 className="font-semibold text-lg mb-2 text-gray-900">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                    
                    <div className="flex items-center gap-1 mb-3">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-xs text-gray-500">({product.reviews})</span>
                    </div>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <span className="font-bold text-lg text-gray-900">
                        TSh {product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          TSh {product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Link to={`/shop/${storeName}/product/${product.id}`}>
                        <Button variant="outline" className="w-full">
                          View Details
                        </Button>
                      </Link>
                      
                      {product.inStock && (
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <Button
                            onClick={() => updateQuantity(product.id, -1)}
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-8 text-center font-medium">
                            {productQuantities[product.id] || 1}
                          </span>
                          <Button
                            onClick={() => updateQuantity(product.id, 1)}
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                      
                      <Button 
                        className={`w-full ${product.inStock 
                          ? 'bg-green-600 hover:bg-green-700' 
                          : 'bg-gray-300 cursor-not-allowed'
                        }`}
                        onClick={() => product.inStock && addToCart(product.id, product.name)}
                        disabled={!product.inStock}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No products found matching your search.</p>
              </div>
            )}

            {/* Related Products Section */}
            <div className="mt-16">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">You might also like</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProducts.map((product) => (
                  <Card key={product.id} className="hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-4">
                      <div className="w-full h-48 rounded-lg overflow-hidden mb-4">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <h3 className="font-semibold text-lg mb-2 text-gray-900">{product.name}</h3>
                      <p className="text-gray-600 text-sm mb-3">{product.description}</p>
                      
                      <div className="flex items-center gap-1 mb-3">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{product.rating}</span>
                      </div>
                      
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-bold text-lg text-gray-900">
                          TSh {product.price.toLocaleString()}
                        </span>
                        <span className="text-green-600 text-sm">In Stock</span>
                      </div>
                      
                      <Button 
                        className="w-full bg-green-600 hover:bg-green-700"
                        onClick={() => addToCart(product.id, product.name)}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Add to Cart
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Customer Reviews Section */}
            <div className="mt-16">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Customer Reviews</h2>
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{storeInfo.rating}</span>
                  <span className="text-gray-500">({storeInfo.reviews} reviews)</span>
                </div>
              </div>
              
              <div className="space-y-4">
                {customerReviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="text-green-600 font-semibold text-sm">
                            {review.name.charAt(0)}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium text-gray-900">{review.name}</span>
                            {review.verified && (
                              <Badge variant="outline" className="text-xs">
                                Verified Purchase
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-4 h-4 ${
                                  i < review.rating 
                                    ? 'fill-yellow-400 text-yellow-400' 
                                    : 'text-gray-300'
                                }`} 
                              />
                            ))}
                          </div>
                          <p className="text-gray-700 mb-2 leading-relaxed">{review.comment}</p>
                          <span className="text-xs text-gray-500">{review.date}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="text-center mt-6">
                <Button variant="outline">
                  View All Reviews
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StorefrontHome;
