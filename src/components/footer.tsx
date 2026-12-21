"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

type FooterLink = {
  label: string
  href: string
}

const quickLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "My Bookings", href: "/my-bookings" },
  { label: "My Profile", href: "/profile" },
]

const supportLinks: FooterLink[] = [
  { label: "Help Center", href: "/help" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
]

const socialLinks = [
  {
    label: "X",
    href: "https://x.com",
    filled: true,
    icon: (
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    filled: true,
    icon: (
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21h-4z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    filled: false,
    icon: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
]

const columnHeadingClass =
  "mb-4 text-xs font-medium tracking-[0.2em] text-white uppercase"

export default function Footer() {
  const [email, setEmail] = useState("")

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setEmail("")
  }

  return (
    <footer className="bg-neutral-950 px-4 pt-14 pb-8 text-neutral-400 md:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <div className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            Wanderlast
          </div>
          <p className="mt-3 text-sm text-neutral-400">
            Your gateway to extraordinary travel experiences around the world.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <h3 className={columnHeadingClass}>Newsletter</h3>
            <p className="mb-4 text-sm text-neutral-400">
              Subscribe to exclusive travel deals &amp; inspiration
            </p>
            <form onSubmit={handleSubscribe} className="relative max-w-xs">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter email"
                className="w-full rounded-sm border border-white/15 bg-white/5 py-2.5 pr-11 pl-3 text-sm text-white outline-none placeholder:text-neutral-500 focus:border-cyan-500"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="absolute top-1/2 right-1 -translate-y-1/2 rounded-sm p-2 text-neutral-300 transition-colors hover:text-white"
              >
                <ArrowRight className="size-4" aria-hidden />
              </button>
            </form>
          </div>

          <nav aria-label="Quick links">
            <h3 className={columnHeadingClass}>Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Support">
            <h3 className={columnHeadingClass}>Support</h3>
            <ul className="space-y-3">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className={columnHeadingClass}>Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:7869011622"
                  className="text-sm transition-colors hover:text-white"
                >
                  786 901 1622
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@wanderlust.com"
                  className="text-sm transition-colors hover:text-white"
                >
                  info@wanderlust.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-neutral-500">
            © 2026 Wanderlust. All rights reserved.
          </p>
          <div className="flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex size-8 items-center justify-center rounded-md border border-white/10 bg-white/5 text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-4"
                  fill={social.filled ? "currentColor" : "none"}
                  stroke={social.filled ? "none" : "currentColor"}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
