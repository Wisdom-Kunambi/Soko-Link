import { useState } from "react";
import { 
  Share2, 
  Search, 
  Mail, 
  Radio, 
  MapPin, 
  Star,
  Facebook,
  Instagram,
  Globe,
  FileText,
  Badge
} from "lucide-react";

export const useAdvertisingChannels = () => {
  const advertisingChannels = [
    {
      id: "social-media",
      title: "Social Media Ads",
      subtext: "Run targeted ads on Instagram and Facebook connected to your business page",
      icon: Share2,
      logos: [Instagram, Facebook],
      color: "bg-pink-500",
      details: {
        description: "Create targeted social media campaigns that reach your ideal customers on Instagram and Facebook. Connect your business page and let our AI optimize your ads for maximum engagement.",
        features: [
          "Automated audience targeting",
          "Creative ad generation",
          "Real-time performance tracking",
          "Budget optimization",
          "Multi-platform posting"
        ],
        pricing: "Starting from $50/week",
        setup: "Setup takes 5-10 minutes. Connect your social accounts and we'll handle the rest."
      }
    },
    {
      id: "blog-google",
      title: "Blog & Google",
      subtext: "Promote your store via sponsored blog articles and Google search ads",
      icon: Search,
      logos: [FileText, Globe],
      color: "bg-blue-500",
      details: {
        description: "Get featured in sponsored blog articles and appear in Google search results. Our content team creates compelling articles while Google ads drive targeted traffic to your store.",
        features: [
          "Professional blog article writing",
          "Google search ads placement",
          "SEO optimization",
          "Performance analytics",
          "Newsletter features available"
        ],
        pricing: "Packages from TZS 25,000",
        setup: "Our team handles content creation and ad setup within 24-48 hours."
      }
    },
    {
      id: "soko-link",
      title: "Soko Link",
      subtext: "Feature your store on the homepage and top search results",
      icon: Badge,
      logos: [Badge, Star],
      color: "bg-indigo-500",
      details: {
        description: "Get premium placement on our homepage and appear in top search results. Maximize your store's visibility with featured positioning that drives high-quality traffic directly to your products.",
        features: [
          "Homepage featured placement",
          "Top search results priority",
          "Store banner customization",
          "Enhanced product visibility",
          "Premium store badge",
          "Newsletter spotlight available"
        ],
        pricing: "Packages from TZS 25,000",
        setup: "Our team will feature your store and optimize placement within 24 hours."
      }
    },
    {
      id: "email-marketing",
      title: "Email Campaigns",
      subtext: "Send newsletters and promotional emails to potential customers",
      icon: Mail,
      logos: [Mail, Star],
      color: "bg-green-500",
      details: {
        description: "Reach customers directly in their inbox with personalized email campaigns. Build relationships and drive repeat purchases with automated email sequences.",
        features: [
          "Email template library",
          "Automated drip campaigns",
          "Customer segmentation",
          "A/B testing",
          "Detailed analytics"
        ],
        pricing: "Starting from $30/month",
        setup: "Quick setup with our drag-and-drop email builder."
      }
    },
    {
      id: "radio-tv",
      title: "Radio & TV Spots",
      subtext: "Get featured on local radio stations and TV channels",
      icon: Radio,
      logos: [Radio, Globe],
      color: "bg-purple-500",
      details: {
        description: "Reach a broader audience through traditional media. Get featured on popular radio shows and local TV channels to build brand awareness.",
        features: [
          "Professional script writing",
          "Voice-over production",
          "Prime time slots available",
          "Local market targeting",
          "Brand awareness tracking"
        ],
        pricing: "Custom pricing based on reach",
        setup: "Production and scheduling handled by our media team."
      }
    },
    {
      id: "location-based",
      title: "Location-Based Ads",
      subtext: "Target customers near your physical store location",
      icon: MapPin,
      logos: [MapPin, Globe],
      color: "bg-orange-500",
      details: {
        description: "Drive foot traffic to your physical store with geo-targeted advertising. Reach customers when they're nearby and ready to shop.",
        features: [
          "Geo-fence targeting",
          "Real-time location data",
          "Store visit tracking",
          "Local search optimization",
          "Mobile-first approach"
        ],
        pricing: "Starting from $40/week",
        setup: "Location setup and radius configuration in minutes."
      }
    }
  ];

  return { advertisingChannels };
};
