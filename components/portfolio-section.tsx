"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const portfolioItems = [
  {
    title: "Solar",
    category: "Web Design",
    color: "bg-gradient-to-br from-purple-600 to-purple-800",
    image: "https://creatifsoft.com/frontend/images/portfolio/home-portfolio/solar.png",
  },
  {
    title: "Cold Stone",
    category: "Branding",
    color: "bg-gradient-to-br from-yellow-400 to-yellow-600",
    image: "https://creatifsoft.com/frontend/images/portfolio/home-portfolio/cold-stone.png",
  },
  {
    title: "Real Honey",
    category: "Product Design",
    color: "bg-gradient-to-br from-amber-400 to-orange-500",
    image: "https://creatifsoft.com/frontend/images/portfolio/home-portfolio/real-honey.png",
  },
  {
    title: "Fresh Juice",
    category: "Packaging",
    color: "bg-gradient-to-br from-pink-400 to-pink-600",
    image: "https://creatifsoft.com/frontend/images/portfolio/home-portfolio/fruitify.png",
  },
  {
    title: "Coloorist",
    category: "Web Design",
    color: "bg-gradient-to-br from-purple-500 to-indigo-600",
    image: "https://creatifsoft.com/frontend/images/portfolio/home-portfolio/coloorist.png",
  },
  {
    title: "Rush Shop",
    category: "E-commerce",
    color: "bg-gradient-to-br from-red-500 to-orange-600",
    image: "https://creatifsoft.com/frontend/images/portfolio/home-portfolio/rush-shop.jpg",
  },
]

export function PortfolioSection() {
  return (
    <section className="relative py-20 md:py-32 bg-[#F5F3EE] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-40 h-40 border-4 border-muted-foreground/10 rounded-full" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
            Our <span className="text-primary">Exhibition</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            We make no empty promises when it comes to excellence. Instead, we let our work speak for itself. Our
            satisfied customers are not less than a pride for us. Creatisoft acquires a robust portfolio that not only
            represents the diverse skills of our teams but, our projects also depicts the efforts that our experts exert
            to sustain and to build long-term business relations with our potential customers.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className={`absolute inset-0 ${item.color}`}>
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover mix-blend-overlay"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-sm text-white/80 mb-1">{item.category}</p>
                  <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
            Our Portfolio
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
