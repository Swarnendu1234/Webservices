"use client"

import { Search, Menu, ArrowRight } from "lucide-react"

export function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="size-8 rounded-xl bg-brand flex items-center justify-center">
              <div className="size-4 rounded-sm bg-white" />
            </div>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            WebForge
          </span>
        </div>

        {/* Nav links */}
        <nav className="hidden lg:flex items-center gap-1">
          {[
            { name: "Home", href: "#hero" },
            { name: "Services", href: "#services" },
            { name: "Work", href: "#work" },
            { name: "Process", href: "#process" },
            { name: "Contact", href: "#contact" }
          ].map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all duration-200"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button 
            aria-label="Search" 
            className="hidden md:flex p-2.5 rounded-xl bg-foreground/5 hover:bg-foreground/10 transition-all duration-200 hover:scale-105"
          >
            <Search className="size-4" />
          </button>
          
          <button className="hidden md:flex items-center gap-2 px-4 py-2.5 bg-brand text-white rounded-xl font-medium text-sm hover:bg-brand/90 transition-all duration-200 hover:scale-105">
            Get Started
            <ArrowRight className="size-4" />
          </button>
          
          <button 
            aria-label="Menu" 
            className="lg:hidden p-2.5 rounded-xl bg-foreground/5 hover:bg-foreground/10 transition-all duration-200"
          >
            <Menu className="size-4" />
          </button>
        </div>
      </div>
    </header>
  )
}
