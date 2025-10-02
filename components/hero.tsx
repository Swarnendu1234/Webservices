"use client"

import Image from "next/image"
import { ArrowUpRight, Star, ArrowRight, Sparkles, Zap } from "lucide-react"

export function Hero() {
  return (
    <section id="hero" className="relative pt-24 pb-8 md:pb-12 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-50" />
      
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div className="relative z-10 space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand/20 border border-brand/30">
            <Sparkles className="size-4 text-brand" />
            <span className="text-sm font-medium text-brand">Modern Web Solutions</span>
          </div>

          {/* Main headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[0.9] tracking-tight">
            <span className="block text-slate-900">
              Build websites
            </span>
            <span className="block mt-2 text-brand">
              that convert
            </span>
            <span className="block mt-2 text-slate-700">
              visitors to customers
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
            We create high-performance websites that combine stunning design with powerful functionality to drive your business growth.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="group flex items-center gap-3 px-6 py-4 bg-brand text-white rounded-2xl font-semibold hover:bg-brand/90 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-brand/25">
              <span>Start Your Project</span>
              <ArrowUpRight className="size-5 group-hover:rotate-45 transition-transform duration-300" />
            </button>
            
            <button className="flex items-center gap-3 px-6 py-4 border border-border rounded-2xl font-semibold hover:bg-foreground/5 transition-all duration-300">
              <div className="size-10 rounded-full bg-foreground/10 flex items-center justify-center">
                <Zap className="size-5" />
              </div>
              <div className="text-left">
                <div className="font-semibold">Free Consultation</div>
                <div className="text-sm text-muted-foreground">30-min strategy call</div>
              </div>
            </button>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-8 pt-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">500+</div>
              <div className="text-sm text-muted-foreground">Projects Delivered</div>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">98%</div>
              <div className="text-sm text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                <Image
                  src="/images/user1.jpg"
                  alt=""
                  width={32}
                  height={32}
                  className="rounded-full ring-2 ring-background"
                />
                <Image
                  src="/images/user2.jpg"
                  alt=""
                  width={32}
                  height={32}
                  className="rounded-full ring-2 ring-background"
                />
                <Image
                  src="/images/user3.jpg"
                  alt=""
                  width={32}
                  height={32}
                  className="rounded-full ring-2 ring-background"
                />
              </div>
              <div className="ml-2">
                <div className="flex items-center gap-1">
                  <Star className="size-4 fill-brand text-brand" />
                  <span className="text-sm font-semibold">4.9</span>
                </div>
                <div className="text-xs text-muted-foreground">from 200+ reviews</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right visual */}
        <div className="relative lg:justify-self-end">
          <div className="relative">
            {/* Floating elements */}
            <div className="absolute -top-4 -left-4 size-20 rounded-2xl bg-gradient-to-br from-brand/20 to-brand/10 backdrop-blur-sm animate-pulse" />
            <div className="absolute -bottom-6 -right-6 size-16 rounded-full bg-gradient-to-br from-brand to-brand/70 animate-bounce" style={{ animationDelay: '1s' }} />
            
            {/* Main image container */}
            <div className="relative h-[500px] w-[400px] rounded-3xl overflow-hidden bg-white border-2 border-slate-200">
              <Image
                src="/images/hero-ai-portrait.jpg"
                alt="Professional web developer"
                fill
                sizes="(min-width: 1024px) 400px, 80vw"
                className="object-cover"
                priority
              />
              

            </div>
            
            {/* Floating card */}
            <div className="absolute -bottom-8 -left-8 bg-card/90 backdrop-blur-xl border border-border/50 rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="size-12 rounded-xl bg-brand/20 flex items-center justify-center">
                  <Zap className="size-6 text-brand" />
                </div>
                <div>
                  <div className="font-semibold text-sm text-foreground">Lightning Fast</div>
                  <div className="text-xs text-muted-foreground">99% Uptime Guaranteed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
