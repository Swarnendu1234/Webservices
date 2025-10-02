import { ArrowRight } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "E-commerce Platform",
    category: "Web Development",
    description: "Modern e-commerce solution with advanced features and seamless user experience."
  },
  {
    title: "Corporate Website",
    category: "Web Design",
    description: "Professional corporate website with clean design and optimized performance."
  },
  {
    title: "SaaS Dashboard",
    category: "UI/UX Design",
    description: "Intuitive dashboard design for SaaS platform with data visualization."
  }
]

export default function OurWorkSection() {
  return (
    <section id="work" className="w-full bg-slate-50 py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 mb-6">
            <span className="size-2 rounded-full bg-brand" />
            <span className="text-sm font-semibold text-slate-700">Our Work</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-slate-900">
            Recent Projects
            <br />
            <span className="text-brand">We've Delivered</span>
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Take a look at some of our recent work and see how we've helped businesses achieve their digital goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group relative rounded-2xl border border-slate-200 bg-white overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              {/* Project Image Placeholder */}
              <div className="h-48 bg-slate-100 relative">
                <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                  Project Image
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className="text-sm font-medium text-brand mb-2">
                  {project.category}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-brand transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  {project.description}
                </p>
                
                <button className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:gap-3 transition-all duration-200">
                  View Project
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}