"use client"

import { Search, MapPin, Phone, Mail, Clock } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface SidebarProps {
  onCategoryFilter?: (category: string | null) => void
  activeCategory?: string | null
}

export default function Sidebar({ onCategoryFilter, activeCategory }: SidebarProps) {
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
  }

  return (
    <aside className="hidden lg:block fixed left-0 top-0 h-full w-80 bg-[var(--studio-beige)] border-r border-[var(--studio-terracotta)]/20 overflow-y-auto">
      <div className="p-6 space-y-8">
        <Link href="/" className="block">
          <div className="w-full aspect-square bg-[var(--studio-terracotta)] rounded-lg flex items-center justify-center mb-8 cursor-pointer hover:bg-[var(--studio-terracotta)]/90 transition-colors">
            <div className="text-center text-white">
              <h1 className="text-2xl font-heading font-semibold mb-1">RTC</h1>
              <p className="text-xs opacity-90 font-body">RAVI Tej</p>
              <p className="text-xs opacity-75 font-body">CONSTRUCTIONS</p>
            </div>
          </div>
        </Link>

        <nav className="space-y-2">
          {navigationLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block px-3 py-2 text-[var(--studio-text)] hover:text-[var(--studio-terracotta)] hover:bg-[var(--studio-terracotta)]/10 rounded-md transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <hr className="border-[var(--studio-terracotta)]/30" />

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

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            type="text"
            placeholder="Search projects..."
            className="pl-10 bg-[var(--studio-beige)] border-[var(--studio-terracotta)]/30 focus:border-[var(--studio-terracotta)] focus:ring-[var(--studio-terracotta)]"
          />
        </div>

        <div className="space-y-3">
          <Button
            variant="outline"
            className="w-full border-[var(--studio-terracotta)] text-[var(--studio-terracotta)] hover:bg-[var(--studio-terracotta)] hover:text-white bg-transparent"
          >
            View on Map
          </Button>
        </div>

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
      </div>
    </aside>
  )
}
