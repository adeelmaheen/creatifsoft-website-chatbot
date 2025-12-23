"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { InfinityLoop } from "@/components/infinity-loop"
import { ScrollIndicator } from "@/components/scroll-indicator"
import { ChevronRight } from "lucide-react"

const projects = [
  {
    name: "Selling Memories",
    subtitle: "Creatif Soft",
    icon: "https://creatifsoft.com/frontend/images/simple/cs-1.png",
    description: "Eminent optimising tactics to stand out from the crowd",
  },
  {
    name: "Craft That Show Skills",
    subtitle: "Tec.org.pk",
    icon: "https://creatifsoft.com/frontend/images/icons/tec-icon.png",
    description: "Digital marketing that excite, inspire, and motivate",
  },
  {
    name: "Change That Signifies",
    subtitle: "Travelo.pk",
    icon: "https://creatifsoft.com/frontend/images/icons/travelo-icon.png",
    description: "Digital marketing that excite, inspire, and motivate",
  },
  {
    name: "Chance to Move Ahead",
    subtitle: "Signstech.co.uk",
    icon: "https://creatifsoft.com/frontend/images/icons/signstech-icon.png",
    description: "Bespoke tech solutions that bring customers closer",
  },
  {
    name: "Confidence To Top",
    subtitle: "Orchardgateproperty.co.uk",
    icon: "https://creatifsoft.com/frontend/images/icons/orchard-icon.png",
    description: "A user-friendly and responsive website with a difference",
  },
  {
    name: "Concepts That Do More",
    subtitle: "sunskytravels.com",
    icon: "https://creatifsoft.com/frontend/images/icons/sunsky-icon.png",
    description: "Interactive and engaging website that defy the ordinary",
  },
  {
    name: "Coherence With Value",
    subtitle: "TheKajvalz.com",
    icon: "https://creatifsoft.com/frontend/images/icons/kajvalz-icon.png",
    description: "Digital solutions with a spoonful of style, flair, & ability",
  },
]

export function HeroSection() {
  const [currentProject, setCurrentProject] = React.useState(0)

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProject((prev) => (prev + 1) % projects.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#7B3F8D] via-[#A94E7C] to-[#E84370] overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-40 lg:opacity-60">
        <InfinityLoop primaryColor="#5A2D6F" secondaryColor="#C63764" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 pt-32 pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-8rem)]">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight text-balance">
                STAND OUT FROM THE REST
              </h1>
              <div className="h-24 overflow-hidden">
                <div
                  className="transition-transform duration-700 ease-in-out"
                  style={{ transform: `translateY(-${currentProject * 96}px)` }}
                >
                  {projects.map((project, index) => (
                    <div key={index} className="h-24 flex flex-col justify-center">
                      <h2 className="text-3xl md:text-4xl font-bold text-white">{project.name}</h2>
                      <p className="text-xl text-white/80 mt-1">{project.subtitle}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-xl text-pretty">
              Creatif Soft is a creative & innovative digital agency that thinks beyond normal. Kind of like a service
              providing agency. More like a talented partner providing effective solutions. At a time when digital
              trends are taking a 360° shift, we use a blend of skills and vision to help your brand grow up and above.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold text-base px-8">
                Success Starts Here
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </div>

            <div className="flex gap-3 pt-4">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentProject(index)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    index === currentProject ? "bg-white w-10" : "bg-white/40 w-2 hover:bg-white/60",
                  )}
                  aria-label={`Go to project ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="hidden lg:block relative h-[400px]">
            {projects.map((project, index) => (
              <div
                key={index}
                className={cn(
                  "absolute inset-0 transition-all duration-700",
                  index === currentProject
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-8 pointer-events-none",
                )}
              >
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 space-y-6 h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <h3 className="text-3xl font-bold text-white">{project.name}</h3>
                        <p className="text-xl text-white/80">{project.subtitle}</p>
                      </div>
                      <img
                        src={project.icon || "/placeholder.svg"}
                        alt={project.subtitle}
                        className="w-20 h-20 object-contain"
                      />
                    </div>
                    <p className="text-white/70 text-lg leading-relaxed">{project.description}</p>
                  </div>
                  <Button
                    variant="outline"
                    className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary transition-all duration-300 w-fit"
                  >
                    Success Starts Here
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-white text-sm font-medium hidden md:block">Scroll Down To Be Amazed</span>
          <ScrollIndicator className="text-white" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-white/5 backdrop-blur-sm border-t border-white/10 py-4 hidden md:block">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex justify-center gap-8 overflow-x-auto scrollbar-hide">
            {projects.map((project, index) => (
              <button
                key={index}
                onClick={() => setCurrentProject(index)}
                className={cn(
                  "text-sm font-medium whitespace-nowrap transition-all duration-300 pb-1",
                  index === currentProject ? "text-white border-b-2 border-white" : "text-white/50 hover:text-white/75",
                )}
              >
                {project.subtitle}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
