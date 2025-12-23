"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function AgencySection() {
  return (
    <section className="relative py-20 md:py-32 bg-[#F5F3EE] overflow-hidden">
      {/* Large watermark text */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden pointer-events-none opacity-5">
        <h2 className="text-[20rem] font-bold text-primary whitespace-nowrap">CREATIVE</h2>
      </div>

      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-32 h-32 border-4 border-muted-foreground/10 rounded-full" />
      <div className="absolute bottom-20 right-20 w-24 h-24 border-4 border-muted-foreground/10 rounded-full" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              The <span className="text-primary">Digital Agency</span> With Potential To Take You Ahead.
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-pretty">
              <p>
                Gone are the days when ordinary was fine. The world is moving fast and so are we. Here, at Creatif Soft,
                we take a human-centered and future proof approach in building performing solutions for today and
                tomorrow. With creativity at the core, we provide unique digital services, dynamic web solutions,
                valuable content, and much more. This allows us to empower prospective brands and their experiences.
              </p>
              <p>
                Using ideas that result in lifetime value, we unbind brands' true capability, so they can embark on a
                journey of continuous success. The only time we chant a big no is when a cold cup of tea and bland ideas
                are on the table. Instead, we think Big, rely on{" "}
                <span className="font-bold text-foreground">Two Cups Of Hot Tea</span>, and{" "}
                <span className="font-bold text-foreground">MAKE IT HAPPEN</span>.
              </p>
            </div>
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
              GET TO KNOW US MORE
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          {/* Right Content - Infinity Loop Graphic */}
          <div className="relative h-[400px] lg:h-[500px] flex items-center justify-center">
            <div className="w-full max-w-md">
              <img
                src="https://creatifsoft.com/frontend/images/simple/cs-1.png"
                alt="Creatif Soft"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
