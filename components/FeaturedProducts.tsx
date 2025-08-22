"use client"

import { useEffect, useState } from "react"
import ProductCard from "./ProductCard"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

// Mock data for featured products
const mockProducts = [
  {
    id: "1",
    name: "Wireless Bluetooth Headphones",
    priceInRs: 2999,
    imagePath: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    description: "High-quality wireless headphones with noise cancellation and long battery life.",
    isAvailableForPurchase: true,
  },
  {
    id: "2",
    name: "Smart Fitness Watch",
    priceInRs: 4999,
    imagePath: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    description: "Track your fitness goals with this advanced smartwatch featuring heart rate monitoring.",
    isAvailableForPurchase: true,
  },
  {
    id: "3",
    name: "Premium Coffee Maker",
    priceInRs: 3999,
    imagePath: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop",
    description: "Brew the perfect cup of coffee with this programmable coffee maker.",
    isAvailableForPurchase: true,
  },
  {
    id: "4",
    name: "Portable Bluetooth Speaker",
    priceInRs: 1999,
    imagePath: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
    description: "Take your music anywhere with this waterproof portable speaker.",
    isAvailableForPurchase: true,
  },
  {
    id: "5",
    name: "Organic Cotton T-Shirt",
    priceInRs: 899,
    imagePath: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    description: "Comfortable and sustainable cotton t-shirt available in multiple colors.",
    isAvailableForPurchase: true,
  },
  {
    id: "6",
    name: "Wireless Charging Pad",
    priceInRs: 1499,
    imagePath: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop",
    description: "Fast wireless charging pad compatible with all Qi-enabled devices.",
    isAvailableForPurchase: true,
  },
  {
    id: "7",
    name: "Stainless Steel Water Bottle",
    priceInRs: 799,
    imagePath: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
    description: "Keep your drinks cold for 24 hours with this insulated water bottle.",
    isAvailableForPurchase: true,
  },
  {
    id: "8",
    name: "LED Desk Lamp",
    priceInRs: 1299,
    imagePath: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
    description: "Adjustable LED desk lamp with multiple brightness levels and color temperatures.",
    isAvailableForPurchase: true,
  },
]

export default function FeaturedProducts() {
  const [products, setProducts] = useState(mockProducts)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Products</h2>
            <p className="text-gray-600">Discover our most popular items</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 h-64 rounded-lg mb-4"></div>
                <div className="bg-gray-200 h-4 rounded mb-2"></div>
                <div className="bg-gray-200 h-4 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">Featured Products</h2>
            <p className="text-gray-600">Discover our most popular items</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/products" className="flex items-center gap-2">
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
