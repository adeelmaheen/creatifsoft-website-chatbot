import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import { Lightbulb, FileSearch, Palette, Code2, Rocket } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Our Approach - Creatif Soft | Development Process",
  description:
    "Discover our five-step development process: product scoping, estimation, design, development, and maintenance.",
}

export default function ApproachPage() {
  const steps = [
    {
      icon: Lightbulb,
      number: "01",
      title: "Product Scoping",
      description:
        "We begin by understanding your vision, business goals, and target audience. Through detailed consultations, we define project scope, requirements, and success metrics to ensure everyone is aligned from the start.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: FileSearch,
      number: "02",
      title: "Time & Cost Estimation",
      description:
        "After scoping, we provide transparent timelines and cost estimates. We break down the project into phases, allocate resources efficiently, and set realistic milestones to deliver on time and within budget.",
      color: "from-pink-500 to-red-500",
    },
    {
      icon: Palette,
      number: "03",
      title: "Design Phase",
      description:
        "Our creative team crafts stunning visuals and intuitive user experiences. From wireframes to high-fidelity mockups, we ensure every pixel serves a purpose and aligns with your brand identity.",
      color: "from-red-500 to-orange-500",
    },
    {
      icon: Code2,
      number: "04",
      title: "Development",
      description:
        "Using cutting-edge technologies and best practices, our developers bring designs to life. We follow agile methodologies, conduct regular testing, and maintain clear communication throughout the build process.",
      color: "from-orange-500 to-yellow-500",
    },
    {
      icon: Rocket,
      number: "05",
      title: "Launch & Maintenance",
      description:
        "Post-launch, we don't disappear. We provide ongoing support, monitor performance, implement updates, and ensure your digital solution continues to perform optimally and evolve with your business needs.",
      color: "from-yellow-500 to-green-500",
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
              Our <span className="text-white/90">Approach</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed text-pretty">
              A Proven 5-Step Process To Transform Your Vision Into Reality
            </p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 md:py-32 bg-[#F5F3EE]">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title={
              <>
                How We <span className="text-primary">Work</span>
              </>
            }
            subtitle="Our systematic approach ensures quality, transparency, and timely delivery at every stage."
            className="mb-16"
          />

          <div className="space-y-12 max-w-5xl mx-auto">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={index}
                  className="group relative bg-white rounded-3xl p-8 md:p-12 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="flex-shrink-0">
                      <div
                        className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon className="w-10 h-10 text-white" />
                      </div>
                    </div>

                    <div className="flex-1 space-y-4">
                      <div className="flex items-center gap-4">
                        <span
                          className={`text-6xl md:text-7xl font-bold bg-gradient-to-br ${step.color} bg-clip-text text-transparent`}
                        >
                          {step.number}
                        </span>
                        <h3 className="text-3xl md:text-4xl font-bold text-foreground">{step.title}</h3>
                      </div>
                      <p className="text-lg text-muted-foreground leading-relaxed text-pretty">{step.description}</p>
                    </div>
                  </div>

                  {/* Connecting Line */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-1/2 -bottom-6 w-1 h-12 bg-gradient-to-b from-primary to-secondary hidden md:block" />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Our Approach Works */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title={
              <>
                Why Our <span className="text-secondary">Process</span> Works
              </>
            }
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "Transparency",
                description: "Clear communication and regular updates keep you informed at every stage.",
              },
              {
                title: "Flexibility",
                description: "Agile methodology allows us to adapt to changing requirements seamlessly.",
              },
              {
                title: "Quality Assurance",
                description: "Rigorous testing and quality checks ensure flawless deliverables.",
              },
              {
                title: "Timely Delivery",
                description: "Structured milestones and efficient resource management keep us on schedule.",
              },
              {
                title: "Client Collaboration",
                description: "Your input shapes the project, making you an integral part of the team.",
              },
              {
                title: "Long-term Support",
                description: "Our relationship doesn't end at launch—we're here for the long haul.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-[#F5F3EE] rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <h4 className="text-xl font-bold text-foreground mb-3">{item.title}</h4>
                <p className="text-muted-foreground leading-relaxed text-pretty">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-[#7B3F8D] to-[#E84370]">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto text-pretty">
            Let's discuss your requirements and see how our proven process can bring your vision to life.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold text-base px-8">
              Get In Touch
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
