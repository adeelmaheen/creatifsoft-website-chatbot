import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function TeamSection() {
  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-br from-[#B85BA7] to-[#E84370] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      {/* Large watermark text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden pointer-events-none opacity-10">
        <h2 className="text-[12rem] font-bold text-white whitespace-nowrap">TEAM</h2>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance">
              Started From Microsoft Paint, Now We Are A Battalion
            </h2>
            <p className="text-lg text-white/90 leading-relaxed text-pretty">
              Humbled by the beginnings, driven by passion, and always ready to beat you at a cricket game, the thinkers
              and makers at creatif soft are the ones who make our services the best of the best. Hailing from Karachi,
              our talented team of software brainiacs, seo intellects, social media geniuses, and wordsmiths make sure
              that they are doing their best. They are the best in the biz, after all. Take our word for them.
            </p>
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold">
              Join Our Force
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          {/* Right Content - Team Image */}
          <div className="relative h-96 lg:h-[500px]">
            <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://creatifsoft.com/frontend/images/simple/aces-of-industry.png"
                alt="Creatif Soft Team - Champions of the industry"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
