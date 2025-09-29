
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Star, Upload, MessageCircle } from "lucide-react";

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Feedback Submitted",
      description: "Thank you for your feedback! We'll review it and get back to you.",
    });
    setRating(0);
    setFeedback("");
    setScreenshot(null);
  };

  const handleScreenshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setScreenshot(file);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">Feedback & Support</h1>
        <p className="text-muted-foreground mt-2">
          Help us improve Soko Link by sharing your thoughts and suggestions
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            Submit Feedback
          </CardTitle>
          <CardDescription>
            Share your experience, report issues, or suggest new features
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Rating Section */}
            <div className="space-y-3">
              <Label>How would you rate your overall experience?</Label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`p-1 transition-colors ${
                      star <= rating 
                        ? "text-yellow-500" 
                        : "text-gray-300 hover:text-yellow-400"
                    }`}
                  >
                    <Star 
                      className="w-8 h-8" 
                      fill={star <= rating ? "currentColor" : "none"}
                    />
                  </button>
                ))}
              </div>
              {rating > 0 && (
                <p className="text-sm text-muted-foreground">
                  {rating === 1 && "Poor - We're sorry to hear that. Please tell us how we can improve."}
                  {rating === 2 && "Fair - There's room for improvement. We'd love to hear your suggestions."}
                  {rating === 3 && "Good - Thanks for the feedback! How can we make it better?"}
                  {rating === 4 && "Very Good - Great! Any specific features you'd like to see?"}
                  {rating === 5 && "Excellent - Wonderful! We're glad you're enjoying Soko Link."}
                </p>
              )}
            </div>

            {/* Feedback Text */}
            <div className="space-y-2">
              <Label htmlFor="feedback">Your Feedback</Label>
              <Textarea
                id="feedback"
                placeholder="Please share your thoughts, suggestions, or report any issues you've encountered..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                rows={6}
                className="resize-none"
                required
              />
            </div>

            {/* Screenshot Upload */}
            <div className="space-y-2">
              <Label htmlFor="screenshot">Screenshot (Optional)</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Upload a screenshot to help us understand your feedback better
                  </p>
                  <Input
                    id="screenshot"
                    type="file"
                    accept="image/*"
                    onChange={handleScreenshotUpload}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById('screenshot')?.click()}
                  >
                    Choose File
                  </Button>
                  {screenshot && (
                    <p className="text-sm text-green-600">
                      File selected: {screenshot.name}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full">
              Submit Feedback
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle>Need Direct Support?</CardTitle>
          <CardDescription>
            For urgent issues or business inquiries, reach out to our support team
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h4 className="font-medium">Email Support</h4>
              <p className="text-sm text-muted-foreground">support@sokolink.co.tz</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">WhatsApp Support</h4>
              <p className="text-sm text-muted-foreground">+255 123 456 789</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-medium">Business Hours</h4>
            <p className="text-sm text-muted-foreground">
              Monday - Friday: 8:00 AM - 6:00 PM (EAT)<br />
              Saturday: 9:00 AM - 2:00 PM (EAT)
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Feedback;
