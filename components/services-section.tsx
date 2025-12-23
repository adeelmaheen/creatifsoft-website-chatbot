"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import { Code, FileText, TrendingUp, Palette, ShoppingCart } from "lucide-react"

const services = [
  {
    icon: Code,
    title: "Web Designing",
    description:
      "When you tell a great story, people listen. But when you show it, people believe in it. A great web design can show your customers what you are capable of and that's what we focus on. As a full-fletch web designing agency, we make businesses, products, and experiences pop out from the masses with the help of high-caliber and engaging websites.",
    image: "https://creatifsoft.com/frontend/images/simple/web-design.png",
  },
  {
    icon: FileText,
    title: "Content Writing",
    description:
      "You can write tons of sentences to explain why your business is the best. But hey that's what everybody does. Writing that not only lure customers but also uplift the brand's value, now that's a different story. The brainers at Creatif Soft write not just any content, but impossible-to-ignore content that your competitors will love to steal.",
    image: "https://creatifsoft.com/frontend/images/simple/content-writing.png",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description:
      "Digital marketing sounds easy. Good digital marketing gets a little hard. But great digital marketing that takes your business to where it should be? That's where our services fit in. Using creativity, industry knowledge, and a whole lot of finesse, we help businesses look their best and be their greatest online.",
    image: "https://creatifsoft.com/frontend/images/simple/digital-marketing.png",
  },
  {
    icon: Palette,
    title: "Branding Solution",
    description:
      "A bird without its wings that cannot take a flight. An architecture without a structure that cannot stand. A bland canvas without colour that can go unnoticed. That's what a brand is without an identity. With the potential to move ahead of these problems, our branding solutions can help your brand move up, stand on strong foundations, and stay in the limelight.",
    image: "https://creatifsoft.com/frontend/images/simple/branding.png",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Websites",
    description:
      "There are so many stores online but customers don't go buying things from everyone. When designing e-commerce stores and businesses, we put ourselves in the shoes of your customers to generate what they want. We get rid of the clunk, focus on what's important, and deliver fast-paced results that can survive against the competition.",
    image: "https://creatifsoft.com/frontend/images/simple/e-commerce-websites.png",
  },
]

export function ServicesSection() {
  const [activeService, setActiveService] = React.useState(0)

  return (
    <section className="relative py-20 md:py-32 bg-white overflow-hidden">
      {/* Large watermark text */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden pointer-events-none opacity-5">
        <h2 className="text-[15rem] font-bold text-secondary whitespace-nowrap">SERVICES</h2>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <SectionHeader
          title={
            <>
              From <span className="text-primary">Website Designing</span> To{" "}
              <span className="text-secondary">Content Creation</span>, We Simply Do It{" "}
              <span className="text-primary">All</span>.
            </>
          }
          className="mb-16"
        />

        <div className="space-y-16">
          {services.map((service, index) => {
            const Icon = service.icon
            const isEven = index % 2 === 0

            return (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${isEven ? "" : "lg:grid-flow-dense"}`}
              >
                {/* Content */}
                <div className={`space-y-4 ${isEven ? "" : "lg:col-start-2"}`}>
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-pretty">{service.description}</p>
                  <div className="flex gap-4 pt-4">
                    <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                      HERE'S MORE
                    </Button>
                    <Button
                      variant="outline"
                      className="border-secondary text-secondary hover:bg-secondary/10 bg-transparent"
                    >
                      OR RING THE BELL
                    </Button>
                  </div>
                </div>

                {/* Image */}
                <div className={`relative h-80 lg:h-96 ${isEven ? "" : "lg:col-start-1 lg:row-start-1"}`}>
                  <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl">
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
  )
}
