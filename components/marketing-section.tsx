import { ArrowRight } from "lucide-react"

const services = [
  {
    title: "Custom Web Design",
    description: "Since 2013, we've guided millions of global users on their digital assets journey!"
  },
  {
    title: "E-commerce Solutions",
    description: "Since 2013, we've guided millions of global users on their digital assets journey!"
  },
  {
    title: "Website Maintenance",
    description: "Since 2013, we've guided millions of global users on their digital assets journey!"
  },
  {
    title: "AI Integration",
    description: "Since 2013, we've guided millions of global users on their digital assets journey!"
  },
  {
    title: "ML Analytics",
    description: "Since 2013, we've guided millions of global users on their digital assets journey!"
  },
  {
    title: "Security Solutions",
    description: "Since 2013, we've guided millions of global users on their digital assets journey!"
  }
]

export default function MarketingSection() {
  return (
    <section id="services" className="w-full bg-white py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-50 border border-slate-200 mb-6">
            <span className="size-2 rounded-full bg-brand" />
            <span className="text-sm font-semibold text-slate-700">Our Services</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-slate-900">
            Everything you need to
            <br />
            <span className="text-brand">succeed online</span>
          </h2>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            From concept to launch, we provide comprehensive web solutions that drive results and grow your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="relative rounded-3xl border border-slate-200 bg-white p-8 hover:shadow-lg transition-all duration-300"
            >
              <h3 className="text-2xl font-semibold mb-6 text-slate-900">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed mb-8">
                {service.description}
              </p>
              <button
                className="absolute bottom-6 right-6 size-12 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
                aria-label={`Learn more about ${service.title}`}
              >
                <ArrowRight className="size-5 text-slate-700" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
