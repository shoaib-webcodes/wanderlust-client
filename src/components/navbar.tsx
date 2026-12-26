"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, User, X } from "lucide-react"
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

const mobileLinkClass =
  "block rounded-md px-3 py-2.5 text-sm text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-cyan-600"

export default function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  // Fold the drawer away after any navigation, including back/forward.
  // Adjusting state during render is the recommended alternative to an effect
  // here: React re-renders immediately, before committing the new pathname.
  const [lastPathname, setLastPathname] = useState(pathname)
  if (lastPathname !== pathname) {
    setLastPathname(pathname)
    setMenuOpen(false)
  }

  // Escape closes the drawer while it is open.
  useEffect(() => {
    if (!menuOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false)
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white">
      <div className="relative flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center">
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

          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-md text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-cyan-600 md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>

        <Link
          href="/"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl font-bold tracking-wide text-cyan-600"
        >
          Wanderlust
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

      {menuOpen ? (
        <>
          <div
            className="fixed inset-x-0 top-16 bottom-0 bg-black/30 md:hidden"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />

          <div
            id="mobile-nav"
            className="absolute inset-x-0 top-full border-t border-neutral-100 bg-white shadow-lg md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1 px-3 py-3">
              {navLinks.map((link) => {
                const active =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href)
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      mobileLinkClass,
                      active && "bg-cyan-50 font-medium text-cyan-600"
                    )}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>
          </div>
        </>
      ) : null}
    </header>
  )
}
