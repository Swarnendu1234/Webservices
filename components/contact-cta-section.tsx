"use client"

import type React from "react"
import { cn } from "@/lib/utils"

export default function ContactCtaSection() {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // No backend hookup; this mirrors the UI only.
  }

  return (
    <section id="contact" aria-labelledby="contact-cta-heading" className="px-6 md:px-10 lg:px-16 py-12 md:py-16 bg-slate-50">
      <div
        className={cn(
          "panel-grid relative rounded-[2rem] border-2 border-slate-200 bg-white shadow-lg",
          "px-6 md:px-10 lg:px-16 py-10 md:py-14 lg:py-20",
        )}
      >
        {/* Top meta label */}
        <p className="text-sm md:text-base font-medium text-brand mb-4 md:mb-6">WebForge</p>

        {/* Heading + Right copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <h2
            id="contact-cta-heading"
            className="lg:col-span-7 text-pretty font-semibold tracking-tight leading-[0.95] 
                       text-4xl md:text-6xl lg:text-7xl xl:text-8xl text-foreground"
          >
            {"Let's talk and"} <br className="hidden md:block" />
            {"discuss with"} <br className="hidden md:block" />
            {"us!"}
          </h2>

          <div className="lg:col-span-5">
            <p className="text-base md:text-lg text-muted-foreground/90">
              Tell us about your goals and we'll propose the right stack, timeline, and budget for your new website.
            </p>
          </div>
        </div>

        {/* Decorative brand mark (top-right) */}
        <div className="hidden md:grid absolute right-8 top-8 grid-cols-2 gap-2">
          <div className="size-6 rounded-sm bg-brand" aria-hidden />
          <div className="size-6 rounded-full bg-brand" aria-hidden />
          <div className="size-6 rounded-full bg-brand" aria-hidden />
          <div className="size-6 rounded-full bg-brand" aria-hidden />
        </div>

        {/* Email input */}
        <form
          onSubmit={onSubmit}
          className="mt-10 md:mt-12 lg:mt-16 flex gap-4 max-w-2xl"
          aria-label="Join our newsletter"
        >
          <input
            id="email"
            type="email"
            placeholder="Enter your email address"
            className="flex-1 px-6 py-4 rounded-xl border-2 border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-500 focus:outline-none focus:border-brand transition-colors"
          />
          <button
            type="submit"
            className="px-8 py-4 bg-brand text-white rounded-xl font-semibold hover:bg-brand/90 transition-colors"
          >
            Subscribe
          </button>
        </form>

        {/* Contact Info */}
        <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-2xl">
          <div className="text-center md:text-left">
            <h3 className="font-semibold text-slate-900 mb-2">Phone</h3>
            <p className="text-slate-600">+1 (555) 123-4567</p>
          </div>
          <div className="text-center md:text-left">
            <h3 className="font-semibold text-slate-900 mb-2">Email</h3>
            <p className="text-slate-600">hello@webforge.com</p>
          </div>
        </div>
      </div>

      {/* Footer links row */}
      <div className="mt-12 flex flex-col md:flex-row items-start md:items-center justify-between text-sm text-slate-500">
        <p>©2025, All Rights Reserved.</p>
        <nav aria-label="Social links" className="mt-3 md:mt-0">
          <ul className="flex items-center gap-8">
            <li>
              <a href="#" className="hover:text-slate-900 transition">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-slate-900 transition">
                Twitter
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-slate-900 transition">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-slate-900 transition">
                Meta
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  )
}