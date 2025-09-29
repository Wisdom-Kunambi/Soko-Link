
import { useParams } from "react-router-dom";
import { Store, Phone, Mail, MapPin, Instagram, Facebook, Twitter, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export function StorefrontFooter() {
  const { storeName } = useParams();
  
  return (
    <footer className="bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-yellow-400 text-black px-2 py-1 rounded font-bold">
                luna BEATS
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Official merchandise store for Luna Beats - Your premier music destination.
            </p>
            <div className="flex gap-3">
              <Button size="icon" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                <Play className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <p className="hover:text-white cursor-pointer">Music</p>
              <p className="hover:text-white cursor-pointer">Merchandise</p>
              <p className="hover:text-white cursor-pointer">Events</p>
              <p className="hover:text-white cursor-pointer">About</p>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+255 700 123 456</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@lunabeats.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Dar es Salaam, Tanzania</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Newsletter</h3>
            <p className="text-sm text-gray-400 mb-4">
              Get updates on new releases and exclusive merchandise.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded text-sm text-white placeholder-gray-400"
              />
              <Button size="sm" className="bg-teal-600 hover:bg-teal-700">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>© 2024 Luna Beats. All rights reserved. Powered by <span className="text-teal-400">Soko Link</span></p>
        </div>
      </div>
    </footer>
  );
}
