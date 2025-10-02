import { cn } from "@/lib/utils"
import { ArrowUpRight, CheckCircle } from "lucide-react"
import Image from "next/image"

const processSteps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description: "We dive deep into your business goals, target audience, and competitive landscape to create a winning strategy.",
    accent: "bg-blue-50 border-blue-200"
  },
  {
    number: "02",
    title: "Design & Prototype",
    description: "Our designers create stunning, user-centered designs that align with your brand and convert visitors.",
    accent: "bg-purple-50 border-purple-200"
  },
  {
    number: "03",
    title: "Development & Testing",
    description: "We build your site with clean, scalable code and rigorously test across all devices and browsers.",
    accent: "bg-green-50 border-green-200"
  },
  {
    number: "04",
    title: "Launch & Optimize",
    description: "We launch your site and continuously monitor performance, making data-driven optimizations.",
    accent: "bg-orange-50 border-orange-200"
  }
]

export default function CoachHelpSection() {
  return (
    <section id="process" className="relative py-12 md:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand/20 border border-brand/30 mb-6">
            <CheckCircle className="size-4 text-brand" />
            <span className="text-sm font-medium text-brand">Our Process</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              How we build websites
            </span>
            <br />
            <span className="text-brand">
              that perform
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our proven 4-step process ensures your website not only looks amazing but also drives real business results.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {processSteps.map((step, index) => (
            <div
              key={step.title}
              className={`relative p-8 rounded-2xl border-2 ${step.accent} hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
            >
              {/* Step number */}
              <div className="text-6xl font-bold text-slate-200 mb-4">
                {step.number}
              </div>
              
              {/* Content */}
              <h3 className="text-2xl font-bold mb-4 text-slate-900">
                {step.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Featured Project Showcase */}
        <div className="relative rounded-3xl overflow-hidden bg-slate-50 border-2 border-slate-200">
          <div className="grid lg:grid-cols-2 gap-8 items-center p-8 md:p-12">
            {/* Left content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand text-white text-sm font-medium">
                ✨ Featured Project
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold leading-tight">
                <span className="text-foreground">Beautiful, fast, and</span>
                <br />
                <span className="text-brand">
                  easy to manage
                </span>
              </h3>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                See how we transformed this client's online presence with a modern, high-converting website that increased their leads by 300%.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="inline-flex items-center gap-2 px-6 py-3 bg-brand text-white rounded-xl font-semibold hover:bg-brand/90 transition-all duration-200">
                  View Case Study
                  <ArrowUpRight className="size-4" />
                </button>
                
                <button className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-xl font-semibold hover:bg-foreground/5 transition-all duration-200">
                  Book Discovery Call
                  <ArrowUpRight className="size-4" />
                </button>
              </div>
            </div>
            
            {/* Right image */}
            <div className="relative">
              <div className="relative h-80 rounded-2xl overflow-hidden bg-white border border-slate-200">
                <Image
                  src="/clean-modern-website-ui-preview.jpg"
                  alt="Modern website preview"
                  fill
                  className="object-cover"
                />

              </div>
              
              {/* Floating metrics */}
              <div className="absolute -bottom-4 -left-4 bg-card/90 backdrop-blur-xl border border-border/50 rounded-xl p-4 shadow-xl">
                <div className="text-2xl font-bold text-brand">300%</div>
                <div className="text-sm text-muted-foreground">Lead Increase</div>
              </div>
              
              <div className="absolute -top-4 -right-4 bg-card/90 backdrop-blur-xl border border-border/50 rounded-xl p-4 shadow-xl">
                <div className="text-2xl font-bold text-green-500">98%</div>
                <div className="text-sm text-muted-foreground">Page Speed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
