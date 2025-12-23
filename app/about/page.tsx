import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import { ArrowRight, Target, Eye, Award, Users } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "About Us - Creatif Soft | Digital Agency Karachi",
  description:
    "Learn about Creatif Soft's journey from 2014 to becoming Karachi's leading digital marketing agency. Our mission, vision, and values drive us to deliver excellence.",
}

export default function AboutPage() {
  const timeline = [
    {
      year: "2014",
      title: "The Beginning",
      description: "Founded by two passionate individuals as a creative Digital Marketing Agency in Karachi.",
    },
    {
      year: "2015",
      title: "Expansion & Growth",
      description: "Expanded into web design and development, extending our services to the UAE market.",
    },
    {
      year: "2016",
      title: "New Horizons",
      description: "Moved to a new workplace, tapped into western markets, and significantly grew our team.",
    },
    {
      year: "2017",
      title: "Structure & Culture",
      description: "Revamped hierarchical structure, employee policies, and introduced workforce incentives.",
    },
    {
      year: "2018",
      title: "Service Enhancement",
      description: "Expanded SEO, Web Designing, and Content Writing services to cater to a larger customer base.",
    },
    {
      year: "2019",
      title: "E-commerce Launch",
      description: "Successfully launched e-commerce stores in the US market through extensive research and planning.",
    },
    {
      year: "2020+",
      title: "Resilience & Growth",
      description: "Continued to grow and operate strongly amidst global uncertainties, serving clients worldwide.",
    },
  ]

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To think big, suffice the vision, and do better every day, making sure that we not only fulfill our clients' expectations but overachieve them.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description:
        "Every individual and company can make a positive impact. We see no challenge as too big and no solution as too small in transforming businesses digitally.",
    },
    {
      icon: Award,
      title: "Excellence First",
      description:
        "We champion quality over quantity, innovation over imitation, and results over promises. Our work speaks louder than our words.",
    },
    {
      icon: Users,
      title: "People Matter",
      description:
        "Creating a platform where employees can foster professional growth and opportunities for dreamers, freshers, students, and experts alike.",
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
              About <span className="text-white/90">Creatif Soft</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed text-pretty">
              Karachi's Top Digital Marketing Agency Since 2014
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-32 bg-[#F5F3EE]">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title={
              <>
                Our <span className="text-primary">Mission</span> & <span className="text-secondary">Vision</span>
              </>
            }
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-pretty">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title={
              <>
                Our <span className="text-primary">Journey</span>
              </>
            }
            subtitle="From a two-person startup to a battalion of creative minds, discover how we've grown over the years."
            className="mb-16"
          />

          <div className="max-w-5xl mx-auto">
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className="relative pl-8 md:pl-12 border-l-4 border-primary hover:border-secondary transition-colors duration-300"
                >
                  <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary border-4 border-white shadow-lg" />
                  <div className="bg-[#F5F3EE] rounded-2xl p-6 md:p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-4xl md:text-5xl font-bold text-primary">{item.year}</span>
                      <h3 className="text-2xl md:text-3xl font-bold text-foreground">{item.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-pretty">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-[#7B3F8D] to-[#E84370]">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
            Ready to Start Your Journey With Us?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto text-pretty">
            Let's create something extraordinary together. Join hands with Karachi's leading digital agency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold text-base px-8">
                Get In Touch
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-primary bg-transparent font-semibold text-base px-8"
              >
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
