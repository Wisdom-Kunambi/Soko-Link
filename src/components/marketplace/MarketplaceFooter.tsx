
import { Link } from "react-router-dom";

export function MarketplaceFooter() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">SL</span>
              </div>
              <span className="font-bold text-xl">Soko Link</span>
            </div>
            <p className="text-gray-400 text-sm">
              Connecting Tanzanian SMEs to the digital marketplace
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/marketplace">Browse Products</Link></li>
              <li><Link to="/marketplace/stores">All Stores</Link></li>
              <li><Link to="/marketplace/help">Help Center</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">For Sellers</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/login">Start Selling</Link></li>
              <li><Link to="/login">Seller Dashboard</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/marketplace/help">Contact Us</Link></li>
              <li>+255 123 456 789</li>
              <li>support@sokolink.com</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 Soko Link. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
