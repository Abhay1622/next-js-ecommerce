import { Users, Award, Truck, Shield } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">About ShopHub</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We're passionate about bringing you the best products at unbeatable prices. 
          Our mission is to make quality shopping accessible to everyone.
        </p>
      </div>

      {/* Story Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <div className="space-y-4 text-gray-600">
            <p>
              Founded in 2020, ShopHub started as a small local store with a big dream: 
              to revolutionize the way people shop online. We believed that quality products 
              shouldn&apos;t come with premium price tags.
            </p>
            <p>
              Today, we&apos;ve grown into one of India&apos;s leading e-commerce platforms, serving 
              millions of customers across the country. Our commitment to quality, customer 
              service, and competitive pricing remains at the heart of everything we do.
            </p>
            <p>
              We work directly with manufacturers and trusted suppliers to eliminate 
              middlemen costs, ensuring you get the best prices without compromising on quality.
            </p>
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 h-96 rounded-2xl flex items-center justify-center">
          <div className="text-white text-center">
            <h3 className="text-2xl font-bold mb-2">10M+</h3>
            <p>Happy Customers</p>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle>Trust & Quality</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-gray-600">
              <p>We never compromise on quality. Every product is carefully selected and tested.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Truck className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle>Fast Delivery</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-gray-600">
              <p>Quick and reliable delivery to your doorstep, with real-time tracking.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <CardTitle>Customer First</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-gray-600">
              <p>Your satisfaction is our priority. We&apos;re here to help 24/7.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                <Award className="h-6 w-6 text-orange-600" />
              </div>
              <CardTitle>Best Prices</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-gray-600">
              <p>Direct manufacturer partnerships ensure you get the best possible prices.</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gray-50 rounded-2xl p-8 mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Our Numbers</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">10M+</div>
            <div className="text-gray-600">Happy Customers</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-green-600 mb-2">50K+</div>
            <div className="text-gray-600">Products</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-purple-600 mb-2">500+</div>
            <div className="text-gray-600">Cities Served</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-orange-600 mb-2">24/7</div>
            <div className="text-gray-600">Customer Support</div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-6">Join Our Team</h2>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
          We&apos;re always looking for passionate individuals who share our vision. 
          If you&apos;re excited about e-commerce and customer service, we&apos;d love to hear from you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            View Open Positions
          </button>
          <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  )
}
