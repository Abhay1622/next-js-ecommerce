"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, ShoppingBag, Truck, Shield, Clock } from "lucide-react"
import Link from "next/link"

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Discover Amazing
                <span className="block text-yellow-300">Products</span>
              </h1>
              <p className="text-xl text-blue-100 max-w-lg">
                Shop the latest trends with unbeatable prices. Quality products delivered right to your doorstep.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                <Link href="/products" className="flex items-center gap-2">
                  Shop Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                <Link href="/categories" className="flex items-center gap-2">
                  Browse Categories
                </Link>
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-yellow-300" />
                <span className="text-sm">Free Shipping</span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-yellow-300" />
                <span className="text-sm">Secure Payment</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-yellow-300" />
                <span className="text-sm">24/7 Support</span>
              </div>
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-yellow-300" />
                <span className="text-sm">Easy Returns</span>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="relative h-96 lg:h-[500px] bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <ShoppingBag className="h-24 w-24 mx-auto text-white/50" />
                  <p className="text-white/70 text-lg">Featured Products</p>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm rounded-lg p-3">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-400 rounded-lg"></div>
              </div>
              <div className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-sm rounded-lg p-3">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-lg"></div>
              </div>
              <div className="absolute top-1/2 -left-8 bg-white/20 backdrop-blur-sm rounded-lg p-2">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-400 rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      </div>
    </section>
  )
}
