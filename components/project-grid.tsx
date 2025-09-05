"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"

interface Project {
  id: number
  title: string
  category: string
  year: string
  location: string
  description: string
  image: string
}

const projects: Project[] = [
  // Residential Projects
  {
    id: 1,
    title: "Century Renata",
    category: "Residential",
    year: "2024",
    location: "Bengaluru",
    description: "Modern residential complex with contemporary design elements and sustainable features.",
    image: "/modern-residential-exterior.png",
  },
  {
    id: 2,
    title: "J P Nagar",
    category: "Residential",
    year: "2023",
    location: "Bengaluru",
    description: "Elegant residential development in the heart of JP Nagar with premium amenities.",
    image: "/contemporary-cultural-center.png",
  },
  {
    id: 3,
    title: "Anupama Rao",
    category: "Residential",
    year: "2024",
    location: "Bengaluru",
    description: "Custom residential design tailored to client's lifestyle and preferences.",
    image: "/modern-industrial-workspace-interior.jpg",
  },
  {
    id: 4,
    title: "Farm House - Shranga Patna",
    category: "Residential",
    year: "2023",
    location: "Shranga Patna",
    description: "Serene farmhouse design blending traditional and modern architectural elements.",
    image: "/luxury-modern-interior-design.jpg",
  },
  {
    id: 5,
    title: "Naryan Nagar",
    category: "Residential",
    year: "In Progress",
    location: "Bengaluru",
    description: "Ongoing residential project featuring innovative design solutions and modern amenities.",
    image: "/architectural-competition-design-concept.jpg",
  },
  {
    id: 6,
    title: "HRBR Layout - Apartment",
    category: "Residential",
    year: "2024",
    location: "Bengaluru",
    description: "Contemporary apartment complex with focus on community living and green spaces.",
    image: "/futuristic-architectural-concept-design.jpg",
  },
  // Commercial Projects
  {
    id: 7,
    title: "Saddless International",
    category: "Commercial",
    year: "2024",
    location: "Bengaluru",
    description: "Modern commercial space designed for international business operations.",
    image: "/modern-residential-exterior.png",
  },
  {
    id: 8,
    title: "Studio Saddles - SS",
    category: "Commercial",
    year: "2023",
    location: "Bengaluru",
    description: "Creative studio space with flexible layouts and contemporary design aesthetics.",
    image: "/contemporary-cultural-center.png",
  },
  {
    id: 9,
    title: "SKF India",
    category: "Commercial",
    year: "2024",
    location: "Bengaluru",
    description: "Industrial commercial facility designed for manufacturing and office operations.",
    image: "/modern-industrial-workspace-interior.jpg",
  },
  // Hospitality Projects
  {
    id: 10,
    title: "Mandara Wedding Venue",
    category: "Hospitality",
    year: "2023",
    location: "Bengaluru",
    description: "Elegant wedding venue with traditional architecture and modern amenities.",
    image: "/luxury-modern-interior-design.jpg",
  },
  {
    id: 11,
    title: "Sunset Valley Homestay - SSVH",
    category: "Hospitality",
    year: "2024",
    location: "Karnataka",
    description: "Boutique homestay offering authentic local experience with modern comfort.",
    image: "/architectural-competition-design-concept.jpg",
  },
]

interface ProjectGridProps {
  activeCategory?: string | null
}

export default function ProjectGrid({ activeCategory }: ProjectGridProps) {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const filteredProjects = activeCategory ? projects.filter((project) => project.category === activeCategory) : projects

  return (
    <div className="p-4 md:p-8 bg-[var(--studio-beige)] min-h-screen">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 transition-all duration-500 ease-in-out">
        {filteredProjects.map((project) => (
          <Link key={project.id} href={`/project/${project.id}`}>
            <Card
              className="group cursor-pointer hover:shadow-lg transition-all duration-300 bg-[var(--studio-beige)] border-[var(--studio-terracotta)]/20 hover:border-[var(--studio-terracotta)]/40 h-full animate-in fade-in-0 duration-300"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <CardContent className="p-0 h-full flex flex-col">
                <div className="aspect-[4/3] overflow-hidden rounded-t-lg relative flex-shrink-0">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className={`w-full h-full object-cover transition-all duration-300 ${
                      hoveredProject === project.id ? "scale-105 blur-sm" : "scale-100"
                    }`}
                  />
                  {hoveredProject === project.id && (
                    <div className="absolute inset-0 bg-[var(--studio-terracotta)]/80 flex items-center justify-center p-4 transition-opacity duration-300">
                      <div className="text-center text-white">
                        <h3 className="font-heading font-medium text-base mb-2">{project.title}</h3>
                        <p className="text-xs opacity-90 font-body">{project.description}</p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-5 bg-[var(--studio-beige)] flex-grow flex flex-col justify-between min-h-0">
                  <div>
                    <h3 className="font-heading font-medium text-[var(--studio-text)] mb-3 group-hover:text-[var(--studio-terracotta)] transition-colors text-base">
                      {project.title}
                    </h3>
                    <div className="flex justify-between text-xs font-body text-[var(--studio-text-light)] mb-2">
                      <span className="bg-[var(--studio-terracotta)]/10 text-[var(--studio-terracotta)] px-2 py-1 rounded-full text-xs font-body font-medium">
                        {project.category}
                      </span>
                      <span className="font-body font-medium">{project.year}</span>
                    </div>
                    <p className="text-xs font-body text-[var(--studio-text-light)]">{project.location}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
