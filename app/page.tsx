"use client"

import { useState } from "react"
import Sidebar from "@/components/sidebar"
import MobileSidebar from "@/components/mobile-sidebar"
import ProjectGrid from "@/components/project-grid"
import Footer from "@/components/footer"

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const handleCategoryFilter = (category: string | null) => {
    setActiveCategory(category)
  }

  return (
    <div className="flex min-h-screen bg-[var(--studio-beige)]">
      <Sidebar onCategoryFilter={handleCategoryFilter} activeCategory={activeCategory} />
      <MobileSidebar onCategoryFilter={handleCategoryFilter} activeCategory={activeCategory} />
      <main className="flex-1 lg:ml-80 bg-[var(--studio-beige)]">
        <ProjectGrid activeCategory={activeCategory} />
        <Footer />
      </main>
    </div>
  )
}
