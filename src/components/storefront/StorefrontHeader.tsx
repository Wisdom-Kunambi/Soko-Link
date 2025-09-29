
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Star, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function StorefrontHeader() {
  const { storeName } = useParams();
  
  // Get store info dynamically based on storeName
  const getStoreInfo = (storeName: string | undefined) => {
    if (storeName?.includes('ntilie')) {
      return {
        name: "Ntilie Electronics",
        rating: 4.6,
        reviews: 132,
        coverImage: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=200&fit=crop&crop=center",
        profileImage: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&h=80&fit=crop&crop=center"
      };
    }
    // Default fallback
    return {
      name: "Store Name",
      rating: 4.5,
      reviews: 0,
      coverImage: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=200&fit=crop&crop=center",
      profileImage: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=80&h=80&fit=crop&crop=center"
    };
  };

  const storeInfo = getStoreInfo(storeName);

  return (
    <header className="bg-black/90 backdrop-blur-sm shadow-sm border-b border-white/10">
      {/* Store Banner with Profile Integration */}
      <div className="relative h-32 md:h-40 overflow-hidden">
        <img 
          src={storeInfo.coverImage}
          alt={`${storeInfo.name} banner`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        
        {/* Navigation Controls Overlay */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
          <Link to="/marketplace" className="text-white hover:underline text-sm bg-black/50 px-3 py-2 rounded">
            ← Back to Marketplace
          </Link>
          <Link to="/marketplace/cart">
            <Button size="sm" className="relative bg-teal-600 hover:bg-teal-700">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Cart
              <Badge className="absolute -top-2 -right-2 w-5 h-5 rounded-full p-0 flex items-center justify-center text-xs bg-red-500">
                0
              </Badge>
            </Button>
          </Link>
        </div>

        {/* Store Info in Banner */}
        <div className="absolute bottom-4 left-4 flex items-center gap-4">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 border-white">
            <img 
              src={storeInfo.profileImage}
              alt={storeInfo.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-white">
            <h1 className="font-bold text-xl md:text-2xl">{storeInfo.name}</h1>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm">{storeInfo.rating}</span>
              </div>
              <span className="text-sm opacity-90">({storeInfo.reviews} reviews)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Simple Navigation */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between py-4">
          <div className="flex space-x-8">
            <Link 
              to={`/shop/${storeName}`}
              className="text-sm font-medium text-white hover:text-teal-400"
            >
              Home
            </Link>
            <Link 
              to={`/shop/${storeName}/products`}
              className="text-sm font-medium text-white hover:text-teal-400"
            >
              All Products
            </Link>
          </div>
          
          <Link to={`/shop/${storeName}/contact`}>
            <Button variant="outline" size="sm" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
              <MessageCircle className="w-4 h-4 mr-2" />
              Contact
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
