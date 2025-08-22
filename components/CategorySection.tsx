"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const categories = [
  {
    id: "electronics",
    name: "Electronics",
    description: "Latest gadgets and tech",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop",
    productCount: 156,
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: "fashion",
    name: "Fashion",
    description: "Trendy clothing and accessories",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
    productCount: 234,
    color: "from-pink-500 to-rose-500"
  },
  {
    id: "home",
    name: "Home & Garden",
    description: "Everything for your home",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
    productCount: 189,
    color: "from-green-500 to-emerald-500"
  },
  {
    id: "sports",
    name: "Sports & Outdoors",
    description: "Equipment for active lifestyle",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
    productCount: 98,
    color: "from-orange-500 to-red-500"
  },
  {
    id: "books",
    name: "Books & Media",
    description: "Knowledge and entertainment",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
    productCount: 312,
    color: "from-purple-500 to-indigo-500"
  },
  {
    id: "beauty",
    name: "Beauty & Health",
    description: "Personal care products",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=300&fit=crop",
    productCount: 145,
    color: "from-yellow-500 to-amber-500"
  }
]

export default function CategorySection() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">Shop by Category</h2>
            <p className="text-gray-600">Find what you're looking for</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/categories" className="flex items-center gap-2">
              View All Categories
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.id}`}>
              <div
                className="group relative overflow-hidden rounded-xl cursor-pointer transition-all duration-300 hover:shadow-xl"
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                {/* Background Image */}
                <div className="relative h-48 w-full">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundImage: `url(${category.image})` }}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300" />
                  
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60 group-hover:opacity-80 transition-opacity duration-300`} />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">{category.name}</h3>
                    <p className="text-sm text-white/80">{category.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        {category.productCount} products
                      </span>
                      <div className={`transform transition-transform duration-300 ${
                        hoveredCategory === category.id ? 'translate-x-1' : ''
                      }`}>
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 border-2 border-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
