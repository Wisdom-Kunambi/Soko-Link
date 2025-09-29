
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, Clock, User, Star } from "lucide-react";

const Academy = () => {
  const videoCategories = [
    {
      title: "Getting Started",
      description: "Learn the basics of SokoLink",
      videos: [
        {
          title: "Setting Up Your Store",
          duration: "3:45",
          instructor: "Sarah Johnson",
          rating: 4.8,
          thumbnail: "/placeholder.svg",
          description: "Learn how to create and customize your first store on SokoLink"
        },
        {
          title: "Adding Your First Product",
          duration: "2:30",
          instructor: "Mike Chen",
          rating: 4.9,
          thumbnail: "/placeholder.svg",
          description: "Step-by-step guide to listing your products effectively"
        },
        {
          title: "Understanding the Dashboard",
          duration: "4:15",
          instructor: "Lisa Williams",
          rating: 4.7,
          thumbnail: "/placeholder.svg",
          description: "Navigate through your SokoLink dashboard like a pro"
        }
      ]
    },
    {
      title: "Sales & Marketing",
      description: "Boost your sales with effective strategies",
      videos: [
        {
          title: "Creating Effective Product Descriptions",
          duration: "5:20",
          instructor: "David Rodriguez",
          rating: 4.9,
          thumbnail: "/placeholder.svg",
          description: "Write compelling descriptions that convert browsers into buyers"
        },
        {
          title: "Using Social Media Integration",
          duration: "6:10",
          instructor: "Emma Taylor",
          rating: 4.8,
          thumbnail: "/placeholder.svg",
          description: "Leverage social media to drive traffic to your store"
        },
        {
          title: "Customer Engagement Best Practices",
          duration: "4:45",
          instructor: "John Smith",
          rating: 4.6,
          thumbnail: "/placeholder.svg",
          description: "Build lasting relationships with your customers"
        }
      ]
    },
    {
      title: "Advanced Features",
      description: "Master the advanced tools and features",
      videos: [
        {
          title: "Analytics and Reporting",
          duration: "7:30",
          instructor: "Rachel Green",
          rating: 4.9,
          thumbnail: "/placeholder.svg",
          description: "Use data to make informed business decisions"
        },
        {
          title: "Inventory Management",
          duration: "5:55",
          instructor: "Tom Anderson",
          rating: 4.7,
          thumbnail: "/placeholder.svg",
          description: "Keep track of your stock efficiently"
        },
        {
          title: "Payment Integration Setup",
          duration: "6:25",
          instructor: "Maria Garcia",
          rating: 4.8,
          thumbnail: "/placeholder.svg",
          description: "Configure payment methods for seamless transactions"
        }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">SokoLink Academy</h1>
        <p className="text-gray-600 text-lg">
          Master SokoLink with our comprehensive video tutorials and educational content. 
          Learn at your own pace and grow your business.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">25+</div>
            <div className="text-sm text-muted-foreground">Video Tutorials</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">4.8</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">1,200+</div>
            <div className="text-sm text-muted-foreground">Students</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">Free</div>
            <div className="text-sm text-muted-foreground">All Content</div>
          </CardContent>
        </Card>
      </div>

      {/* Video Categories */}
      {videoCategories.map((category, categoryIndex) => (
        <div key={categoryIndex} className="space-y-4">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">{category.title}</h2>
            <p className="text-gray-600">{category.description}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.videos.map((video, videoIndex) => (
              <Card key={videoIndex} className="hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-t-lg">
                    <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                      <Play className="w-5 h-5 mr-2" />
                      Play Video
                    </Button>
                  </div>
                  <Badge className="absolute top-2 right-2 bg-black bg-opacity-70 text-white">
                    <Clock className="w-3 h-3 mr-1" />
                    {video.duration}
                  </Badge>
                </div>
                
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{video.title}</CardTitle>
                  <CardDescription>{video.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {video.instructor}
                    </div>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
                      {video.rating}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}

      {/* Call to Action */}
      <Card className="bg-gradient-to-r from-green-500 to-blue-500 text-white">
        <CardContent className="p-6 text-center">
          <h3 className="text-xl font-semibold mb-2">Ready to Start Learning?</h3>
          <p className="mb-4">
            Join thousands of successful merchants who have transformed their businesses with SokoLink.
          </p>
          <Button variant="secondary" size="lg">
            Start Your First Lesson
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Academy;
