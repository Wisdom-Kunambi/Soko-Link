import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Star, MapPin, Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

const MarketplaceHome = () => {
const [searchQuery, setSearchQuery] = useState("");
const [followedStores, setFollowedStores] = useState<number[]>([]);
const { toast } = useToast();
const { t } = useLanguage();

const handleFollowStore = (storeId: number, storeName: string) => {
const isFollowing = followedStores.includes(storeId);
    
    if (isFollowing) {
      setFollowedStores(prev => prev.filter(id => id !== storeId));
      toast({
        title: "Unfollowed",
        description: `You've unfollowed ${storeName}`,
      });
    } else {
      setFollowedStores(prev => [...prev, storeId]);
      toast({
        title: "Following",
        description: `You'll be notified when ${storeName} adds new products`,
      });
    }
  };

  const [featuredStores, setFeaturedStores] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
      fetch("https://api.sokolink.store/api/v1/stores")
        .then((res) => res.json())
        .then((data) => {
          console.log("API response:", data.message);
          console.log("API response:", data.data);
          // find where the store list actually is
          const storesArray =
            Array.isArray(data.data)
              ? data.data
              : [];
  
          setFeaturedStores(storesArray);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setError(err.message);
          setLoading(false);
        });
    }, []);

    useEffect(() => {
      fetch("https://api.sokolink.store/api/v1/categories")
        .then((res) => res.json())
        .then((data) => {
          console.log("API response:", data.message);
          console.log("API response:", data.data);
          // find where the store list actually is
          const categoryArray =
            Array.isArray(data.data)
              ? data.data
              : [];
  
          setCategories(categoryArray);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setError(err.message);
          setLoading(false);
        });
    }, []);
  

  const featuredStoress = [
    {
      id: 1,
      name: "Ulonda's Kitchen",
      category: "Chakula na Vinywaji",
      rating: 4.8,
      reviews: 245,
      location: "Kariakoo, Dar es Salaam",
      image: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop&crop=center",
      description: "Chakula halisi cha Kitanzania na mazao ya mitaani"
    },
    {
      id: 2,
      name: "Ntilie Electronics",
      category: "Vifaa vya Umeme",
      rating: 4.6,
      reviews: 132,
      location: "Posta, Mwanza",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop&crop=center",
      description: "Simu, kompyuta na vifaa vya kisasa"
    },
    {
      id: 3,
      name: "Mama Fatuma's Crafts",
      category: "Sanaa za Mikono",
      rating: 4.9,
      reviews: 89,
      location: "Tengeru, Arusha",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center",
      description: "Sanaa za jadi za Kitanzania na mikeka"
    },
    {
      id: 4,
      name: "Duka la Mavazi ya Mama",
      category: "Mavazi",
      rating: 4.7,
      reviews: 156,
      location: "Ilala, Dar es Salaam",
      image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=300&fit=crop&crop=center",
      description: "Mavazi ya kisasa na ya kitamaduni"
    },
    {
      id: 5,
      name: "Kilimo Fresh Market",
      category: "Mazao ya Kilimo",
      rating: 4.5,
      reviews: 203,
      location: "Morogoro",
      image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&h=300&fit=crop&crop=center",
      description: "Mazao safi kutoka mashambani"
    },
    {
      id: 6,
      name: "Bahari Fish Market",
      category: "Samaki na Bahari",
      rating: 4.4,
      reviews: 78,
      location: "Kivukoni, Dar es Salaam",
      image: "https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=400&h=300&fit=crop&crop=center",
      description: "Samaki safi wa baharini na ziwa"
    }
  ];

  const categoriess = [
    { name: "Chakula na Vinywaji", icon: "🍽️", count: 145, image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&h=300&fit=crop&crop=center" },
    { name: "Vifaa vya Umeme", icon: "📱", count: 82, image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop&crop=center" },
    { name: "Mavazi", icon: "👕", count: 128, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=300&fit=crop&crop=center" },
    { name: "Nyumba na Bustani", icon: "🏠", count: 65, image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&crop=center" },
    { name: "Sanaa za Mikono", icon: "🎨", count: 45, image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center" },
    { name: "Mazao ya Kilimo", icon: "🌾", count: 98, image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop&crop=center" }
  ];

  return (
    <div className="space-y-8">
      {/* Tanzanian-themed Hero Banner */}
      <div className="relative bg-gradient-to-r from-green-600 via-yellow-500 to-blue-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t('marketplace.welcome')}
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
              {t('marketplace.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Link to="/marketplace/stores">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                  {t('marketplace.exploreStores')}
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-white/10 border-white/30 text-white hover:bg-white/20">
                  {t('marketplace.startSelling')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Section */}
        <div className="mb-12">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-4 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder={t('marketplace.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 text-lg"
            />
          </div>
        </div>

        {/* Categories */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">{t('marketplace.shopByCategory')}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {categories.map((category) => (
              <Card key={category.name} className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardContent className="p-4">
                  <div className="relative h-24 mb-4 rounded-lg overflow-hidden">
                    <img 
                      src={category.image} 
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <span className="text-2xl">{category.icon}</span>
                    </div>
                  </div>
                  <h3 className="font-semibold text-center mb-1 text-sm">{category.name}</h3>
                  <p className="text-xs text-muted-foreground text-center">{category.count} {t('marketplace.stores')}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Featured Stores - Clean Store Cards */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">{t('marketplace.featuredStores')}</h2>
            <Link to="/marketplace/stores">
              <Button variant="outline">{t('marketplace.viewAllStores')}</Button>
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-3">
            {featuredStores.map((store) => (
              <Card key={store.id} className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
                <CardContent className="p-0">
                  <div className="relative h-48 rounded-t-lg overflow-hidden">
                    <img 
                      src={store.image} 
                      alt={store.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <Badge className="absolute top-3 left-3 bg-green-600 text-white">
                      {store.category}
                    </Badge>
                  </div>
                  <div className="p-6">
                    <div className="mb-4">
                      <h3 className="font-bold text-xl mb-2">{store.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                        {store.description}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <MapPin className="w-4 h-4" />
                        {store.country}, {store.region}
                      </div>
                      <div className="flex items-center gap-1 mb-4">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{store.rating}</span>
                        <span className="text-sm text-muted-foreground">
                          ({store.review_count} {t('marketplace.reviews')})
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <Link to={`/shop/${store.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`} className="flex-1">
                        <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                          {t('marketplace.visitStore')}
                        </Button>
                      </Link>
                      <Button 
                        variant="outline"
                        size="default"
                        onClick={() => handleFollowStore(store.id, store.name)}
                        className={`px-4 ${followedStores.includes(store.id) 
                          ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' 
                          : 'hover:bg-gray-50'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${followedStores.includes(store.id) ? 'fill-current text-red-500' : ''}`} />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Tanzanian Business Success Stories */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">{t('marketplace.successStories')}</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="bg-gradient-to-br from-green-50 to-blue-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                    MF
                  </div>
                  <div>
                    <h3 className="font-bold">Mama Fatuma</h3>
                    <p className="text-sm text-muted-foreground">Sanaa za Mikono</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  {t('marketplace.testimonial1')}
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-yellow-50 to-green-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center text-white font-bold">
                    JM
                  </div>
                  <div>
                    <h3 className="font-bold">Juma Mwalimu</h3>
                    <p className="text-sm text-muted-foreground">Mazao ya Kilimo</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  {t('marketplace.testimonial2')}
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-blue-50 to-green-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                    AS
                  </div>
                  <div>
                    <h3 className="font-bold">Amina Salim</h3>
                    <p className="text-sm text-muted-foreground">Mavazi ya Kike</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  {t('marketplace.testimonial3')}
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MarketplaceHome;
