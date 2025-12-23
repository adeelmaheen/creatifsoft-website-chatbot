import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="relative py-20 md:py-32 bg-[#F5F3EE] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

      {/* Large watermark text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 overflow-hidden pointer-events-none opacity-5">
        <h2 className="text-[10rem] font-bold text-primary whitespace-nowrap">TOGETHER</h2>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              LET'S MAKE IT TO THE EXTRA MILE{" "}
              <span className="text-primary">
                *<br />
                TOGETHER
              </span>
            </h2>
            <p className="text-sm text-muted-foreground italic">
              *Be it the business race or an actual one, we'll help you conquer it.
            </p>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-pretty">
              <p>
                From your journey of a startup to becoming an industry tycoon, we can help you in every stage of your
                courageous story without a hitch. Our spirit to exceed clients' expectations can make sure your business
                reaches the top-most floor of success. All you have to do is rely on our craftsmanship of building a
                tall enough ladder. In other words, our digital solutions can get the results.
              </p>
            </div>
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold">
              get started
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          {/* Right Content - Product Image */}
          <div className="relative h-96 lg:h-[500px] flex items-center justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-2xl" />
              <img
                src="https://creatifsoft.com/frontend/images/simple/book-cs.png"
                alt="Journey of a Startup - Creatif Soft"
                className="relative z-10 w-full h-auto object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
