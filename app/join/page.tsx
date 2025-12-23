import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/section-header"
import {
  Users,
  TrendingUp,
  Heart,
  Coffee,
  Plane,
  Award,
  Code,
  FileText,
  LineChart,
  Share2,
  Palette,
  Headphones,
} from "lucide-react"

export const metadata = {
  title: "Join Us - Creatif Soft | Career Opportunities",
  description:
    "Join Karachi's top digital agency. Explore career opportunities, company culture, and benefits at Creatif Soft.",
}

export default function JoinPage() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Growth Opportunities",
      description: "Clear career progression paths and skill development programs",
    },
    {
      icon: Coffee,
      title: "Complimentary Meals",
      description: "Free refreshments and meals to keep you energized",
    },
    {
      icon: Plane,
      title: "Yearly Tours",
      description: "Annual company trips across Pakistan for team bonding",
    },
    {
      icon: Heart,
      title: "Work-Life Balance",
      description: "Flexible hours and remote work options available",
    },
    {
      icon: Users,
      title: "Collaborative Culture",
      description: "Work with talented professionals in a friendly environment",
    },
    {
      icon: Award,
      title: "Monthly Rewards",
      description: "Recognition and incentives for outstanding performance",
    },
  ]

  const openings = [
    {
      icon: Code,
      title: "Full Stack Web Developer",
      positions: "1 Position",
      type: "Full-time",
      description: "Build cutting-edge web applications with modern technologies",
    },
    {
      icon: Palette,
      title: "UI/UX Designer",
      positions: "1 Position",
      type: "Full-time",
      description: "Create stunning user experiences and intuitive interfaces",
    },
    {
      icon: Palette,
      title: "Graphic Designer",
      positions: "1 Position",
      type: "Full-time",
      description: "Design compelling visuals for digital and print media",
    },
    {
      icon: FileText,
      title: "Content Writer",
      positions: "6 Positions",
      type: "Full-time",
      description: "Craft engaging content that drives results",
    },
    {
      icon: LineChart,
      title: "SEO Executive",
      positions: "5 Positions",
      type: "Full-time",
      description: "Optimize websites for search engines and drive organic growth",
    },
    {
      icon: Share2,
      title: "Social Media Executive",
      positions: "5 Positions",
      type: "Full-time",
      description: "Manage social media campaigns and build online communities",
    },
    {
      icon: Headphones,
      title: "Customer Support Executive",
      positions: "4 Positions",
      type: "Full-time",
      description: "Provide exceptional support to our valued clients",
    },
    {
      icon: LineChart,
      title: "Sales Executive",
      positions: "2 Positions",
      type: "Full-time",
      description: "Drive business growth through strategic client relationships",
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
              Join Our <span className="text-white/90">Team</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed text-pretty">
              Be Part of Karachi's Leading Digital Agency
            </p>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20 md:py-32 bg-[#F5F3EE]">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title={
              <>
                Why <span className="text-primary">Creatif Soft</span>?
              </>
            }
            subtitle="We're not just a workplace—we're a community of passionate professionals committed to growth, innovation, and excellence."
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-pretty">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeader
            title={
              <>
                Current <span className="text-secondary">Openings</span>
              </>
            }
            subtitle="Find the perfect role that matches your skills and passion."
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {openings.map((job, index) => {
              const Icon = job.icon
              return (
                <div
                  key={index}
                  className="bg-[#F5F3EE] rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{job.title}</h3>
                  <div className="flex items-center gap-3 mb-3 text-sm">
                    <span className="text-primary font-semibold">{job.positions}</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-muted-foreground">{job.type}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">{job.description}</p>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-primary to-secondary text-white hover:from-primary/90 hover:to-secondary/90"
                  >
                    Apply Now
                  </Button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Application CTA */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-[#7B3F8D] to-[#E84370]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
              Don't See Your Role?
            </h2>
            <p className="text-xl text-white/90 mb-8 text-pretty">
              We're always looking for talented individuals. Send us your CV and let's explore opportunities together.
            </p>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 max-w-2xl mx-auto">
              <p className="text-white mb-4 text-lg font-semibold">Submit your application to:</p>
              <a
                href="mailto:hr@creatifsoft.com"
                className="text-2xl md:text-3xl font-bold text-white hover:text-white/80 transition-colors"
              >
                hr@creatifsoft.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
