"use client"

import { useState, useEffect } from "react"
import { Search, Filter, Grid, List, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import ProductCard from "@/components/ProductCard"

// Mock data for all products
const allProducts = [
  {
    id: "1",
    name: "Wireless Bluetooth Headphones",
    priceInRs: 2999,
    imagePath: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    description: "High-quality wireless headphones with noise cancellation and long battery life.",
    isAvailableForPurchase: true,
    category: "Electronics"
  },
  {
    id: "2",
    name: "Smart Fitness Watch",
    priceInRs: 4999,
    imagePath: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    description: "Track your fitness goals with this advanced smartwatch featuring heart rate monitoring.",
    isAvailableForPurchase: true,
    category: "Electronics"
  },
  {
    id: "3",
    name: "Premium Coffee Maker",
    priceInRs: 3999,
    imagePath: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop",
    description: "Brew the perfect cup of coffee with this programmable coffee maker.",
    isAvailableForPurchase: true,
    category: "Home & Garden"
  },
  {
    id: "4",
    name: "Portable Bluetooth Speaker",
    priceInRs: 1999,
    imagePath: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    description: "Take your music anywhere with this waterproof portable speaker.",
    isAvailableForPurchase: true,
    category: "Electronics"
  },
  {
    id: "5",
    name: "Organic Cotton T-Shirt",
    priceInRs: 899,
    imagePath: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    description: "Comfortable and sustainable cotton t-shirt available in multiple colors.",
    isAvailableForPurchase: true,
    category: "Fashion"
  },
  {
    id: "6",
    name: "Wireless Charging Pad",
    priceInRs: 1499,
    imagePath: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop",
    description: "Fast wireless charging pad compatible with all Qi-enabled devices.",
    isAvailableForPurchase: true,
    category: "Electronics"
  },
  {
    id: "7",
    name: "Stainless Steel Water Bottle",
    priceInRs: 799,
    imagePath: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
    description: "Keep your drinks cold for 24 hours with this insulated water bottle.",
    isAvailableForPurchase: true,
    category: "Sports & Outdoors"
  },
  {
    id: "8",
    name: "LED Desk Lamp",
    priceInRs: 1299,
    imagePath: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
    description: "Adjustable LED desk lamp with multiple brightness levels and color temperatures.",
    isAvailableForPurchase: true,
    category: "Home & Garden"
  },
  {
    id: "9",
    name: "Running Shoes",
    priceInRs: 2499,
    imagePath: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    description: "Comfortable running shoes with excellent cushioning and support.",
    isAvailableForPurchase: true,
    category: "Sports & Outdoors"
  },
  {
    id: "10",
    name: "Smartphone Case",
    priceInRs: 599,
    imagePath: "https://images.unsplash.com/photo-1603314585442-ee3b3c16fbcf?w=400&h=400&fit=crop",
    description: "Protective smartphone case with shock absorption technology.",
    isAvailableForPurchase: true,
    category: "Electronics"
  },
  {
    id: "11",
    name: "Yoga Mat",
    priceInRs: 899,
    imagePath: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop",
    description: "Non-slip yoga mat perfect for home workouts and meditation.",
    isAvailableForPurchase: true,
    category: "Sports & Outdoors"
  },
  {
    id: "12",
    name: "Face Cream",
    priceInRs: 699,
    imagePath: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop",
    description: "Hydrating face cream with natural ingredients for all skin types.",
    isAvailableForPurchase: true,
    category: "Beauty & Health"
  }
]

const categories = ["All", "Electronics", "Fashion", "Home & Garden", "Sports & Outdoors", "Beauty & Health"]

export default function ProductsPage() {
  const [products, setProducts] = useState(allProducts)
  const [filteredProducts, setFilteredProducts] = useState(allProducts)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState("name")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    let filtered = products

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.priceInRs - b.priceInRs
        case "price-high":
          return b.priceInRs - a.priceInRs
        case "name":
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

    setFilteredProducts(filtered)
  }, [products, searchQuery, selectedCategory, sortBy])

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i}>
                <div className="bg-gray-200 h-64 rounded-lg mb-4"></div>
                <div className="bg-gray-200 h-4 rounded mb-2"></div>
                <div className="bg-gray-200 h-4 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">All Products</h1>
        <p className="text-gray-600">Discover our complete collection</p>
      </div>

      {/* Filters and Search */}
      <div className="mb-8 space-y-4">
        {/* Search Bar */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {/* Sort */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border rounded px-2 py-1 text-sm"
              >
                <option value="name">Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>

            {/* View Mode */}
            <div className="flex items-center gap-1 border rounded">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          Showing {filteredProducts.length} of {products.length} products
        </p>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products found</p>
          <p className="text-gray-400">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className={`grid gap-6 ${
          viewMode === "grid" 
            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
            : "grid-cols-1"
        }`}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
