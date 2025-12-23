"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SectionHeader } from "@/components/section-header"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import Link from "next/link"

const categories = ["View All", "E-commerce", "Website Design", "Mobile Applications", "Logo Design", "Branding"]

const projects = [
  {
    title: "Travelo",
    category: "Website Design",
    description: "Travel booking platform with seamless user experience",
    image: "https://creatifsoft.com/frontend/images/portfolio/home-portfolio/solar.png",
    color: "from-blue-500 to-purple-600",
  },
  {
    title: "SignsTech",
    category: "E-commerce",
    description: "E-commerce store for custom signage solutions",
    image: "https://creatifsoft.com/frontend/images/portfolio/home-portfolio/cold-stone.png",
    color: "from-yellow-400 to-orange-500",
  },
  {
    title: "Real Honey",
    category: "Branding",
    description: "Complete branding and packaging design",
    image: "https://creatifsoft.com/frontend/images/portfolio/home-portfolio/real-honey.png",
    color: "from-amber-400 to-orange-600",
  },
  {
    title: "Fruitify",
    category: "Website Design",
    description: "Fresh juice delivery service platform",
    image: "https://creatifsoft.com/frontend/images/portfolio/home-portfolio/fruitify.png",
    color: "from-pink-400 to-rose-600",
  },
  {
    title: "Coloorist",
    category: "Website Design",
    description: "Interior design portfolio website",
    image: "https://creatifsoft.com/frontend/images/portfolio/home-portfolio/coloorist.png",
    color: "from-purple-500 to-indigo-600",
  },
  {
    title: "Rush Shop",
    category: "E-commerce",
    description: "Fashion e-commerce with modern aesthetics",
    image: "https://creatifsoft.com/frontend/images/portfolio/home-portfolio/rush-shop.jpg",
    color: "from-red-500 to-pink-600",
  },
  {
    title: "Orchard Gate",
    category: "Website Design",
    description: "Real estate property management portal",
    image: "https://creatifsoft.com/frontend/images/portfolio/home-portfolio/solar.png",
    color: "from-green-500 to-teal-600",
  },
  {
    title: "SunSky Travels",
    category: "Website Design",
    description: "Travel agency booking system",
    image: "https://creatifsoft.com/frontend/images/portfolio/home-portfolio/cold-stone.png",
    color: "from-cyan-400 to-blue-600",
  },
  {
    title: "Kajvalz",
    category: "Branding",
    description: "Complete brand identity and logo design",
    image: "https://creatifsoft.com/frontend/images/portfolio/home-portfolio/real-honey.png",
    color: "from-indigo-500 to-purple-600",
  },
]

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("View All")

  const filteredProjects =
    activeCategory === "View All" ? projects : projects.filter((project) => project.category === activeCategory)

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-br from-[#7B3F8D] via-[#A94E7C] to-[#E84370] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse delay-700" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight text-balance">
              Our <span className="text-white/90">Portfolio</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed text-pretty">
              Some Collection Of Our Latest Work
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Content */}
      <section className="py-20 md:py-32 bg-[#F5F3EE]">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title={
              <>
                Our <span className="text-primary">Awesome</span> Work
              </>
            }
            subtitle="We make no empty promises when it comes to excellence. Our work speaks for itself."
            className="mb-12"
          />

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className={`font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-gradient-to-r from-primary to-secondary text-white hover:from-primary/90 hover:to-secondary/90"
                    : "border-primary text-primary hover:bg-primary/10"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className="group relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`}>
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover mix-blend-overlay group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-sm text-white/80 font-medium">{project.category}</p>
                    <h3 className="text-3xl font-bold text-white">{project.title}</h3>
                    <p className="text-white/90 text-sm">{project.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Want to see more of our incredible work?</p>
            <Link href="/contact">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
                Discuss Your Project
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Inline CSS for animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <Footer />
    </main>
  )
}
