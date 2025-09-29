
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart, Heart, Share2, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const StorefrontProductDetail = () => {
  const { storeName, id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();

  const product = {
    id: 1,
    name: "Premium Maize Flour 2kg",
    price: 4500,
    description: "High-quality maize flour, locally sourced and milled to perfection. Perfect for making ugali, chapati, and other traditional foods.",
    rating: 4.7,
    reviews: 23,
    inStock: true,
    stockCount: 50,
    category: "Grains",
    images: ["", "", ""]
  };

  const addToCart = () => {
    toast({
      title: "Added to Cart",
      description: `${quantity}x ${product.name} added to your cart`,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to={`/shop/${storeName}/products`} className="inline-flex items-center gap-2 text-blue-600 hover:underline mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Product Images */}
        <div>
          <div className="w-full h-96 bg-gray-200 rounded-lg mb-4"></div>
          <div className="grid grid-cols-3 gap-2">
            {product.images.map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded cursor-pointer"></div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <Badge className="mb-2">{product.category}</Badge>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{product.rating}</span>
                <span className="text-muted-foreground">({product.reviews} reviews)</span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-3xl font-bold">TSh {product.price.toLocaleString()}</div>
            {product.inStock ? (
              <p className="text-green-600">✓ In stock ({product.stockCount} available)</p>
            ) : (
              <p className="text-red-600">Out of stock</p>
            )}
          </div>

          <p className="text-muted-foreground">{product.description}</p>

          {product.inStock && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium">Quantity:</label>
                <div className="flex items-center">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    -
                  </Button>
                  <span className="mx-4 font-medium">{quantity}</span>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                  >
                    +
                  </Button>
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={addToCart} className="flex-1">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
                <Button variant="outline" size="icon">
                  <Heart className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Customer Reviews */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">Customer {i}</span>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">Great quality flour, perfect for making ugali!</p>
                    <span className="text-xs text-muted-foreground">2 weeks ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StorefrontProductDetail;
