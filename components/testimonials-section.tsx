"use client"
import { Card } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Quote } from "lucide-react"

const testimonials = [
  {
    name: "SIDDIQUAH ALI",
    role: "PROJECT MANAGER, TRAVELO PK",
    text: "I initially approached them for the SEO of my website. I'm just enthralled by the boost in my ranking. I would highly recommend their reliable services.",
    image: "https://creatifsoft.com/frontend/images/customer-reviews/Travelo.jpg",
  },
  {
    name: "HASSAM KHAN",
    role: "MANAGING DIRECTOR, CENBIZ GLOBAL",
    text: "Wow! I must say I am impressed by another fantastic experience. You gave a brand identity to my business through a beautiful logo design. Good job Creatif Soft!",
    image: "https://creatifsoft.com/frontend/images/customer-reviews/Cenbiz-Global.jpg",
  },
  {
    name: "ABDULLAH",
    role: "INTERNATIONAL DIGITAL MARKETING DIRECTOR, FOUND PK",
    text: "Thank you Creatif Soft for the efficient and incredible content writing service provided by you.",
    image: "https://creatifsoft.com/frontend/images/customer-reviews/Found.jpg",
  },
  {
    name: "MUHAMMAD HAMZA",
    role: "PROJECT MANAGER, WRITERS PK",
    text: "We decided to rebrand our entire website as it was very outdated. With the help of Creatif Soft, we were able to make it more interactive and engaging. Thank you for all the support.",
    image: "https://creatifsoft.com/frontend/images/customer-reviews/Writers.jpg",
  },
  {
    name: "SARAH KHAN",
    role: "CEO, MESOL",
    text: "The team at Creatif Soft proved to be very professional. We are very happy with the final product.",
    image: "https://creatifsoft.com/frontend/images/customer-reviews/Mesol.jpg",
  },
  {
    name: "NATALIA",
    role: "PROJECT MANAGER, CUSTOMIZED JACKETS",
    text: "The content for our social media marketing was really exceptional. After trying some other digital media companies and freelancers, we are proud to say that we have settled for Creatif Soft and its services.",
    image: "https://creatifsoft.com/frontend/images/customer-reviews/Customize-Jackets.jpg",
  },
]

export function TestimonialsSection() {
  return (
    <section className="relative py-20 md:py-32 bg-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
            <span className="text-primary">Trusted</span> by Many
          </h2>
          <p className="text-2xl font-semibold text-secondary">Loved by Many More</p>
        </div>

        {/* Testimonials Carousel */}
        <div className="max-w-6xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="h-full bg-gradient-to-br from-primary/5 to-secondary/5 border-none shadow-lg hover:shadow-xl transition-shadow">
                    <div className="p-6 space-y-4">
                      <Quote className="w-8 h-8 text-primary" />
                      <p className="text-muted-foreground leading-relaxed text-pretty min-h-[120px]">
                        {testimonial.text}
                      </p>
                      <div className="flex items-center gap-4 pt-4 border-t border-border">
                        <img
                          src={testimonial.image || "/placeholder.svg"}
                          alt={testimonial.name}
                          className="w-12 h-12 rounded-full object-cover border-2 border-primary"
                        />
                        <div>
                          <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-8">
              <CarouselPrevious className="static" />
              <CarouselNext className="static" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  )
}
