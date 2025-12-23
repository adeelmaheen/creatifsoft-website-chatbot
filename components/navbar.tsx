"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, Phone, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const [isScrolled, setIsScrolled] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "/", label: "HOME" },
    { href: "/about", label: "ABOUT US" },
    { href: "/services", label: "SERVICES" },
    { href: "/portfolio", label: "PORTFOLIO" },
    { href: "/approach", label: "APPROACH US" },
    { href: "/contact", label: "CONTACT US" },
    { href: "/join", label: "JOIN US" },
  ]

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white/95 backdrop-blur-sm shadow-md" : "bg-transparent",
      )}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3">
            <img
              src={
                isScrolled
                  ? "https://creatifsoft.com/frontend/images/simple/cs-1.png"
                  : "https://creatifsoft.com/frontend/images/logo/white-logo-cs.png"
              }
              alt="Creatif Soft"
              className="h-10 object-contain transition-all"
            />
            <span className={cn("text-xl font-bold hidden sm:inline", isScrolled ? "text-primary" : "text-white")}>
              Creatif Soft
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              className={cn(
                "font-medium",
                isScrolled
                  ? "border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
                  : "border-white text-white hover:bg-white hover:text-primary bg-transparent",
              )}
            >
              Get a Quote
            </Button>
            <a
              href="tel:02134977733"
              className={cn(
                "flex items-center gap-2 text-sm font-medium",
                isScrolled ? "text-foreground" : "text-white",
              )}
            >
              <Phone className="w-4 h-4" />
              021 - 34977733
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn("p-2", isScrolled ? "text-foreground" : "text-white")}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn("lg:hidden p-2", isScrolled ? "text-foreground" : "text-white")}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="py-4 border-t border-border bg-white">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors px-4 py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {/* Mobile actions */}
              <div className="lg:hidden flex flex-col gap-3 px-4 pt-2">
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Get a Quote
                </Button>
                <a
                  href="tel:02134977733"
                  className="flex items-center justify-center gap-2 text-sm font-medium text-foreground"
                >
                  <Phone className="w-4 h-4" />
                  021 - 34977733
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
