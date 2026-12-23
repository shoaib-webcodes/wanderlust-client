"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { User } from "lucide-react"
import { cn } from "@/lib/utils"

type NavLink = {
  label: string
  href: string
}

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations" },
  { label: "Add Destination", href: "/add-destination" },
  { label: "My Bookings", href: "/my-bookings" },
  { label: "Admin", href: "/admin" },
]

const actionLinkClass =
  "text-sm text-neutral-700 transition-colors hover:text-cyan-600"

export default function Navbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white">
      <div className="relative flex h-16 items-center justify-between px-4 md:px-6">
        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href)
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  actionLinkClass,
                  active &&
                    "border-b-2 border-cyan-600 pb-0.5 font-medium text-cyan-600"
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <Link
          href="/"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl font-bold tracking-wide text-cyan-600"
        >
          Wanderlast
        </Link>

        <div className="ml-auto flex items-center gap-4 md:gap-5">
          <Link
            href="/profile"
            className={cn(actionLinkClass, "hidden items-center gap-1.5 sm:flex")}
          >
            <User className="size-3.5" aria-hidden="true" />
            Profile
          </Link>
          <Link href="/login" className={actionLinkClass}>
            Login
          </Link>
          <Link href="/signup" className={actionLinkClass}>
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  )
}
