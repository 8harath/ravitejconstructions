"use client"

import { useState } from "react"
import { Search, MapPin, Phone, Mail, Clock, Instagram, Menu } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

interface MobileSidebarProps {
  onCategoryFilter?: (category: string | null) => void
  activeCategory?: string | null
}

export default function MobileSidebar({ onCategoryFilter, activeCategory }: MobileSidebarProps) {
  const [isOpen, setIsOpen] = useState(false)

  const navigationLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "People", href: "/people" },
    { name: "Contact Us", href: "/contact" },
  ]

  const projectCategories = ["All", "Residential", "Commercial", "Hospitality"]

  const handleCategoryClick = (category: string) => {
    const filterValue = category === "All" ? null : category
    onCategoryFilter?.(filterValue)
    setIsOpen(false)
  }

  const sidebarContent = (
    <div className="p-6 space-y-8 h-full overflow-y-auto">
      {/* Logo */}
      <div className="text-center">
        <div className="w-full aspect-square bg-[var(--studio-terracotta)] rounded-lg flex items-center justify-center mb-4 mx-auto max-w-32">
          <div className="text-center text-white">
            <h1 className="text-xl font-heading font-semibold mb-1">RTC</h1>
            <p className="text-xs opacity-90 font-body">RAVI Tej</p>
            <p className="text-xs opacity-75 font-body">CONSTRUCTIONS</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {navigationLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="block px-3 py-2 text-[var(--studio-text)] hover:text-[var(--studio-terracotta)] hover:bg-[var(--studio-terracotta)]/10 rounded-md transition-colors"
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </a>
        ))}
      </nav>

      {/* Divider */}
      <hr className="border-gray-300" />

      {/* Project Categories */}
      <div>
        <h3 className="text-xs font-body font-semibold text-[var(--studio-text)] mb-3 uppercase tracking-wide">Projects</h3>
        <nav className="space-y-1">
          {projectCategories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`block w-full text-left px-3 py-2 text-xs font-body rounded-md transition-all duration-300 ${
                activeCategory === (category === "All" ? null : category)
                  ? "bg-[var(--studio-terracotta)] text-white"
                  : "text-[var(--studio-text-light)] hover:text-[var(--studio-terracotta)] hover:bg-[var(--studio-terracotta)]/10"
              }`}
            >
              {category}
            </button>
          ))}
        </nav>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          type="text"
          placeholder="Search projects..."
          className="pl-10 bg-[var(--studio-beige)] border-[var(--studio-terracotta)]/30 focus:border-[var(--studio-terracotta)] focus:ring-[var(--studio-terracotta)]"
        />
      </div>

      {/* Contact Info */}
      <div className="space-y-4 text-xs font-body">
        <div className="flex items-start gap-3">
          <MapPin className="w-4 h-4 text-[var(--studio-terracotta)] mt-0.5 flex-shrink-0" />
          <div className="text-[var(--studio-text-light)]">
            <p>No. 32, Ground Floor, 3rd Cross</p>
            <p>United Streets, Narayan Nagar 3rd Block</p>
            <p>Dodkallsandra, Bengaluru 560062</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Phone className="w-4 h-4 text-[var(--studio-terracotta)]" />
          <span className="text-[var(--studio-text-light)]">+91 10:30-5:30</span>
        </div>

        <div className="flex items-center gap-3">
          <Mail className="w-4 h-4 text-[var(--studio-terracotta)]" />
          <span className="text-[var(--studio-text-light)]">ravitejconstructions@gmail.com</span>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="w-4 h-4 text-[var(--studio-terracotta)] mt-0.5" />
          <div className="text-[var(--studio-text-light)]">
            <p>Mon - Sat: 10:30 - 17:30</p>
          </div>
        </div>
      </div>

      {/* Map & Social Links */}
      <div className="space-y-3">
        <Button
          variant="outline"
          className="w-full border-[var(--studio-terracotta)] text-[var(--studio-terracotta)] hover:bg-[var(--studio-terracotta)] hover:text-white bg-transparent"
        >
          View on Map
        </Button>

        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1 border-[var(--studio-terracotta)] text-[var(--studio-terracotta)] hover:bg-[var(--studio-terracotta)] hover:text-white bg-transparent"
          >
            <Instagram className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="flex-1 border-[var(--studio-terracotta)] text-[var(--studio-terracotta)] hover:bg-[var(--studio-terracotta)] hover:text-white bg-transparent"
          >
            <Mail className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="lg:hidden">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="fixed top-4 left-4 z-50 bg-[var(--studio-beige)]/90 backdrop-blur-sm border border-[var(--studio-terracotta)]/30 text-[var(--studio-text)] hover:text-[var(--studio-terracotta)]"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-80 bg-[var(--studio-beige)] p-0">
          {sidebarContent}
        </SheetContent>
      </Sheet>
    </div>
  )
}
