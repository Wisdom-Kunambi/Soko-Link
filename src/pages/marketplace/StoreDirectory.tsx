
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Star, Store, MapPin } from "lucide-react";
//import { useStore } from "@/hooks/useStores";

const StoreDirectory = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://api.sokolink.store/api/v1/stores")
    .then((res) => res.json())
    .then((data) => setData(data));
  }, []);

  console.log(data);

  const stores = [
    { 
      name: "Ulonda's Kitchenz", 
      category: "Food & Beverages", 
      rating: 4.8, 
      products: 45,
      location: "Dar es Salaam",
      description: "Fresh local food and traditional Tanzanian cuisine"
    },
    { 
      name: "Ntilie Electronics", 
      category: "Electronics", 
      rating: 4.6, 
      products: 128,
      location: "Mwanza",
      description: "Latest electronics and mobile devices"
    },
    { 
      name: "Grace Fashion", 
      category: "Fashion", 
      rating: 4.9, 
      products: 76,
      location: "Arusha",
      description: "Trendy fashion for modern women"
    },
    { 
      name: "Samwel Hardware", 
      category: "Hardware", 
      rating: 4.7, 
      products: 92,
      location: "Dodoma",
      description: "Quality tools and construction materials"
    },
    { 
      name: "Mama Halima's Beauty", 
      category: "Beauty", 
      rating: 4.5, 
      products: 34,
      location: "Zanzibar",
      description: "Natural beauty products and cosmetics"
    },
    { 
      name: "Baba John's Garden", 
      category: "Home & Garden", 
      rating: 4.4, 
      products: 58,
      location: "Mbeya",
      description: "Plants, seeds, and gardening supplies"
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Store Directory</h1>
        <p className="text-muted-foreground mb-6">
          Discover amazing stores from local Tanzanian entrepreneurs
        </p>
        
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search stores..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stores.map((store) => (
          <Card key={store.name} className="hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="w-full h-32 bg-gradient-to-r from-green-100 to-blue-100 rounded-lg mb-4 flex items-center justify-center">
                <Store className="w-12 h-12 text-green-600" />
              </div>
              <CardTitle className="flex items-center justify-between">
                <span>{store.name}</span>
                <Badge variant="secondary">{store.category}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{store.description}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">{store.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{store.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{store.products} products</span>
                </div>
              </div>
              
              <Link to={`/shop/${store.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                <Button className="w-full">
                  Visit Store
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default StoreDirectory;
