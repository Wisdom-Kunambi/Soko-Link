
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Instagram, Facebook } from "lucide-react";

export const useCampaignSteps = (campaignData: any, handleInputChange: any) => {
  const steps = [
    { number: 1, title: "Setup", description: "Business info & campaign details" },
    { number: 2, title: "Target", description: "Define your audience" },
    { number: 3, title: "Ads", description: "Select your posts" },
    { number: 4, title: "Budget", description: "Set budget & duration" },
    { number: 5, title: "Summary", description: "Review & launch" }
  ];

  const renderStepContent = (currentStep: number) => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="businessName">Business Name</Label>
              <Input
                id="businessName"
                value={campaignData.businessName}
                onChange={(e) => handleInputChange("businessName", e.target.value)}
                placeholder="Enter your business name"
              />
            </div>
            <div>
              <Label htmlFor="campaignName">Campaign Name</Label>
              <Input
                id="campaignName"
                value={campaignData.campaignName}
                onChange={(e) => handleInputChange("campaignName", e.target.value)}
                placeholder="Name your campaign"
              />
            </div>
            <div>
              <Label htmlFor="cta">Call to Action</Label>
              <Select value={campaignData.cta} onValueChange={(value) => handleInputChange("cta", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Learn More">Learn More</SelectItem>
                  <SelectItem value="Shop Now">Shop Now</SelectItem>
                  <SelectItem value="Sign Up">Sign Up</SelectItem>
                  <SelectItem value="Contact Us">Contact Us</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="destinationLink">Destination Link</Label>
              <Input
                id="destinationLink"
                value={campaignData.destinationLink}
                onChange={(e) => handleInputChange("destinationLink", e.target.value)}
                placeholder="https://your-website.com"
              />
            </div>
            <div>
              <Label htmlFor="package">Package</Label>
              <Select value={campaignData.package} onValueChange={(value) => handleInputChange("package", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">Basic - $50/week</SelectItem>
                  <SelectItem value="standard">Standard - $100/week</SelectItem>
                  <SelectItem value="premium">Premium - $200/week</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="bg-gray-100 h-40 rounded-lg flex items-center justify-center mb-4">
              <div className="text-center">
                <MapPin className="w-8 h-8 mx-auto mb-2 text-gray-500" />
                <p className="text-sm text-gray-600">Map View</p>
              </div>
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={campaignData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                placeholder="Enter city or address"
              />
            </div>
            <div>
              <Label htmlFor="radius">Radius (km)</Label>
              <Select value={campaignData.radius} onValueChange={(value) => handleInputChange("radius", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5 km</SelectItem>
                  <SelectItem value="10">10 km</SelectItem>
                  <SelectItem value="25">25 km</SelectItem>
                  <SelectItem value="50">50 km</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="gender">Gender</Label>
              <Select value={campaignData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="ageRange">Age Range</Label>
              <Select value={campaignData.ageRange} onValueChange={(value) => handleInputChange("ageRange", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="18-24">18-24</SelectItem>
                  <SelectItem value="25-34">25-34</SelectItem>
                  <SelectItem value="35-44">35-44</SelectItem>
                  <SelectItem value="45-54">45-54</SelectItem>
                  <SelectItem value="25-54">25-54</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Platforms</Label>
              <div className="flex gap-2 mt-2">
                <Button
                  variant={campaignData.platforms.includes("instagram") ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    const platforms = campaignData.platforms.includes("instagram")
                      ? campaignData.platforms.filter((p: string) => p !== "instagram")
                      : [...campaignData.platforms, "instagram"];
                    handleInputChange("platforms", platforms);
                  }}
                >
                  <Instagram className="w-4 h-4 mr-2" />
                  Instagram
                </Button>
                <Button
                  variant={campaignData.platforms.includes("facebook") ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    const platforms = campaignData.platforms.includes("facebook")
                      ? campaignData.platforms.filter((p: string) => p !== "facebook")
                      : [...campaignData.platforms, "facebook"];
                    handleInputChange("platforms", platforms);
                  }}
                >
                  <Facebook className="w-4 h-4 mr-2" />
                  Facebook
                </Button>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div>
              <Label>Select Posts to Promote</Label>
              <p className="text-sm text-gray-600 mb-4">Choose from your recent Instagram/Facebook posts</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((post) => (
                <div key={post} className="border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
                  <div className="bg-gray-200 aspect-square rounded mb-2 flex items-center justify-center">
                    <span className="text-gray-500">Post {post}</span>
                  </div>
                  <p className="text-xs text-gray-600">Sample post caption...</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-xs text-gray-500">2 days ago</span>
                    <Button size="sm" variant="outline">Select</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="budget">Weekly Budget ($)</Label>
              <Select value={campaignData.budget} onValueChange={(value) => handleInputChange("budget", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="25">$25/week</SelectItem>
                  <SelectItem value="50">$50/week</SelectItem>
                  <SelectItem value="100">$100/week</SelectItem>
                  <SelectItem value="200">$200/week</SelectItem>
                  <SelectItem value="custom">Custom amount</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="duration">Campaign Duration</Label>
              <Select value={campaignData.duration} onValueChange={(value) => handleInputChange("duration", value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">1 week</SelectItem>
                  <SelectItem value="14">2 weeks</SelectItem>
                  <SelectItem value="30">1 month</SelectItem>
                  <SelectItem value="90">3 months</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Card className="bg-blue-50">
              <CardContent className="p-4">
                <h4 className="font-semibold mb-2">Estimated Reach</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Daily Reach</p>
                    <p className="font-semibold">1,200 - 3,500 people</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Total Budget</p>
                    <p className="font-semibold">${parseInt(campaignData.budget) * parseInt(campaignData.duration) / 7}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Campaign Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Campaign Name:</span>
                <span className="font-medium">{campaignData.campaignName || "Untitled Campaign"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Business:</span>
                <span className="font-medium">{campaignData.businessName || "Your Business"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Platforms:</span>
                <div className="flex gap-1">
                  {campaignData.platforms.map((platform: string) => (
                    <Badge key={platform} variant="secondary" className="text-xs">
                      {platform}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Target Location:</span>
                <span className="font-medium">{campaignData.location || "Not set"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Budget:</span>
                <span className="font-medium">${campaignData.budget}/week</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Duration:</span>
                <span className="font-medium">{parseInt(campaignData.duration) / 7} week(s)</span>
              </div>
              <div className="flex justify-between border-t pt-3">
                <span className="text-gray-600 font-semibold">Total Cost:</span>
                <span className="font-bold">${parseInt(campaignData.budget) * parseInt(campaignData.duration) / 7}</span>
              </div>
            </div>
            <Card className="bg-green-50 mt-4">
              <CardContent className="p-4">
                <p className="text-sm">
                  Your campaign will be reviewed and launched within 24 hours. You'll receive email updates on performance.
                </p>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return { steps, renderStepContent };
};
