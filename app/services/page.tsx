import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import { Code, FileText, TrendingUp, Palette, ShoppingCart, Search, Share2, Mail } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Our Services - Creatif Soft | Digital Marketing & Web Design",
  description:
    "Explore our comprehensive digital services including web design, content writing, digital marketing, branding solutions, and e-commerce development.",
}

export default function ServicesPage() {
  const services = [
    {
      icon: Code,
      title: "Web Designing",
      shortDesc: "Beautiful, engaging, and mobile-friendly websites",
      description:
        "When you tell a great story, people listen. But when you show it, people believe in it. A great web design can show your customers what you are capable of and that's what we focus on. As a full-fledged web designing agency, we make businesses, products, and experiences pop out from the masses with the help of high-caliber and engaging websites.",
      features: ["Unique Designs", "Mobile Responsive", "Interactive UI/UX", "CMS Integration", "Fast Loading"],
      image: "https://creatifsoft.com/frontend/images/simple/web-design.png",
    },
    {
      icon: FileText,
      title: "Content Writing",
      shortDesc: "Extraordinary content that informs, convinces, and inspires",
      description:
        "You can write tons of sentences to explain why your business is the best. But hey that's what everybody does. Writing that not only lures customers but also uplifts the brand's value, now that's a different story. The brainers at Creatif Soft write not just any content, but impossible-to-ignore content that your competitors will love to steal.",
      features: ["SEO Optimized", "Engaging Copy", "Blog Writing", "Product Descriptions", "Social Media Content"],
      image: "https://creatifsoft.com/frontend/images/simple/content-writing.png",
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing",
      shortDesc: "Comprehensive solutions to boost your online presence",
      description:
        "Digital marketing sounds easy. Good digital marketing gets a little hard. But great digital marketing that takes your business to where it should be? That's where our services fit in. Using creativity, industry knowledge, and a whole lot of finesse, we help businesses look their best and be their greatest online.",
      features: ["SEO", "PPC Campaigns", "Social Media Marketing", "Email Marketing", "Analytics & Reporting"],
      image: "https://creatifsoft.com/frontend/images/simple/digital-marketing.png",
    },
    {
      icon: Palette,
      title: "Branding Solutions",
      shortDesc: "Create distinctive brands with authenticity and innovation",
      description:
        "A bird without its wings that cannot take a flight. An architecture without a structure that cannot stand. A bland canvas without color that can go unnoticed. That's what a brand is without an identity. With the potential to move ahead of these problems, our branding solutions can help your brand move up, stand on strong foundations, and stay in the limelight.",
      features: ["Logo Design", "Brand Identity", "Brand Guidelines", "Marketing Collateral", "Rebranding"],
      image: "https://creatifsoft.com/frontend/images/simple/branding.png",
    },
    {
      icon: ShoppingCart,
      title: "E-commerce Websites",
      shortDesc: "Establish a strong online presence and accelerate growth",
      description:
        "There are so many stores online but customers don't go buying things from everyone. When designing e-commerce stores and businesses, we put ourselves in the shoes of your customers to generate what they want. We get rid of the clunk, focus on what's important, and deliver fast-paced results that can survive against the competition.",
      features: [
        "Custom E-commerce",
        "Payment Integration",
        "Inventory Management",
        "Secure Checkout",
        "Mobile Commerce",
      ],
      image: "https://creatifsoft.com/frontend/images/simple/e-commerce-websites.png",
    },
  ]

  const subServices = [
    {
      icon: Search,
      title: "Search Engine Optimization",
      description: "Improve rankings and reach more customers organically with data-driven SEO strategies.",
    },
    {
      icon: TrendingUp,
      title: "Pay Per Click (PPC)",
      description: "Data-driven PPC campaigns across search engines to maximize ROI and conversions.",
    },
    {
      icon: Share2,
      title: "Social Media Marketing",
      description: "Maximum user engagement on Facebook, Twitter, Instagram, and other social platforms.",
    },
    {
      icon: Mail,
      title: "Email Marketing",
      description: "Purposeful emails that connect with customers and drive meaningful engagement.",
    },
  ]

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
              Our <span className="text-white/90">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed text-pretty">
              From Website Designing To Content Creation, We Simply Do It All
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => {
              const Icon = service.icon
              const isEven = index % 2 === 0

              return (
                <div
                  key={index}
                  className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${isEven ? "" : "lg:grid-flow-dense"}`}
                >
                  <div className={`space-y-6 ${isEven ? "" : "lg:col-start-2"}`}>
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary mb-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-foreground">{service.title}</h2>
                    <p className="text-lg text-secondary font-semibold">{service.shortDesc}</p>
                    <p className="text-muted-foreground leading-relaxed text-pretty">{service.description}</p>

                    <div className="space-y-3">
                      <h4 className="font-bold text-foreground">Key Features:</h4>
                      <ul className="grid grid-cols-2 gap-3">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-muted-foreground">
                            <div className="w-2 h-2 rounded-full bg-gradient-to-br from-primary to-secondary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link href="/contact">
                      <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold">
                        Get Started
                      </Button>
                    </Link>
                  </div>

                  <div className={`relative h-80 lg:h-96 ${isEven ? "" : "lg:col-start-1 lg:row-start-1"}`}>
                    <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-300">
                      <img
                        src={service.image || "/placeholder.svg"}
                        alt={service.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Digital Marketing Sub-Services */}
      <section className="py-20 md:py-32 bg-[#F5F3EE]">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title={
              <>
                <span className="text-primary">Digital Marketing</span> Solutions
              </>
            }
            subtitle="Comprehensive strategies to add nitro to your business engines"
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {subServices.map((subService, index) => {
              const Icon = subService.icon
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{subService.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-pretty">{subService.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-[#7B3F8D] to-[#E84370]">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
            Ready to Elevate Your Digital Presence?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto text-pretty">
            Let's discuss how our services can transform your business and drive real results.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold text-base px-8">
              Request a Quote
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
