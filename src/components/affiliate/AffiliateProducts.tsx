
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Filter } from "lucide-react";
import ProductsTable from "./ProductsTable";

interface AffiliateProductsProps {
  className?: string;
}

const AffiliateProducts: React.FC<AffiliateProductsProps> = ({ className }) => {
  const [searchTerm, setSearchTerm] = useState<string>("");

  return (
    <div className={`space-y-6 ${className || ""}`}>
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-semibold">Products Management</h2>
          <p className="text-gray-600">View and manage your product listings</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add New Product
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select>
          <SelectTrigger className="w-48">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="electronics">Electronics</SelectItem>
            <SelectItem value="accessories">Accessories</SelectItem>
            <SelectItem value="events">Events</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Products Table */}
      <ProductsTable />
    </div>
  );
};

export default AffiliateProducts;
