import Link from "next/link"
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Project {
  id: number
  title: string
  category: string
  year: string
  location: string
  client: string
  team: string
  area: string
  cost: string
  consultants: string
  contractor: string
  description: string
  heroImage: string
  gallery: string[]
}

interface ProjectDetailProps {
  project: Project
  previousProject: Project | null
  nextProject: Project | null
}

export default function ProjectDetail({ project, previousProject, nextProject }: ProjectDetailProps) {
  return (
    <div className="min-h-screen bg-[var(--studio-beige)]">
      {/* Back Button */}
      <div className="p-4 lg:p-6 border-b border-[var(--studio-terracotta)]/20 bg-[var(--studio-beige)]">
        <Link href="/">
          <Button
            variant="ghost"
            className="text-[var(--studio-text)] hover:text-[var(--studio-terracotta)] hover:bg-[var(--studio-terracotta)]/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Button>
        </Link>
      </div>

      {/* Hero Image */}
      <div className="aspect-[16/9] lg:aspect-[21/9] overflow-hidden">
        <img src={project.heroImage || "/placeholder.svg"} alt={project.title} className="w-full h-full object-cover" />
      </div>

      {/* Project Information */}
      <div className="p-4 lg:p-8 bg-[var(--studio-beige)]">
        <div className="max-w-6xl mx-auto">
          {/* Title and Category */}
          <div className="mb-6 lg:mb-8">
            <h1 className="text-display text-[var(--studio-text)] mb-2">{project.title}</h1>
            <p className="text-body text-[var(--studio-terracotta)] font-body font-medium">{project.category}</p>
          </div>

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8 lg:mb-12">
            <div className="space-y-6">
              <div>
                <h3 className="text-caption font-body font-semibold text-[var(--studio-text)] uppercase tracking-wide mb-2">Client</h3>
                <p className="text-caption text-[var(--studio-text-light)]">{project.client}</p>
              </div>
              <div>
                <h3 className="text-caption font-body font-semibold text-[var(--studio-text)] uppercase tracking-wide mb-2">Team</h3>
                <p className="text-caption text-[var(--studio-text-light)]">{project.team}</p>
              </div>
              <div>
                <h3 className="text-caption font-body font-semibold text-[var(--studio-text)] uppercase tracking-wide mb-2">Year</h3>
                <p className="text-caption text-[var(--studio-text-light)]">{project.year}</p>
              </div>
              <div>
                <h3 className="text-caption font-body font-semibold text-[var(--studio-text)] uppercase tracking-wide mb-2">
                  Location
                </h3>
                <p className="text-caption text-[var(--studio-text-light)]">{project.location}</p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-caption font-body font-semibold text-[var(--studio-text)] uppercase tracking-wide mb-2">Area</h3>
                <p className="text-caption text-[var(--studio-text-light)]">{project.area}</p>
              </div>
              <div>
                <h3 className="text-caption font-body font-semibold text-[var(--studio-text)] uppercase tracking-wide mb-2">Cost</h3>
                <p className="text-caption text-[var(--studio-text-light)]">{project.cost}</p>
              </div>
              <div>
                <h3 className="text-caption font-body font-semibold text-[var(--studio-text)] uppercase tracking-wide mb-2">
                  Consultants
                </h3>
                <p className="text-caption text-[var(--studio-text-light)]">{project.consultants}</p>
              </div>
              <div>
                <h3 className="text-caption font-body font-semibold text-[var(--studio-text)] uppercase tracking-wide mb-2">
                  Contractor
                </h3>
                <p className="text-caption text-[var(--studio-text-light)]">{project.contractor}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8 lg:mb-12">
            <h3 className="text-subheading font-heading text-[var(--studio-text)] mb-4">Project Description</h3>
            <p className="text-body text-[var(--studio-text-light)] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Gallery */}
          <div className="mb-8 lg:mb-12">
            <h3 className="text-subheading font-heading text-[var(--studio-text)] mb-6">Gallery</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              {project.gallery.map((image, index) => (
                <div key={index} className="aspect-[4/3] overflow-hidden rounded-lg">
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`${project.title} - Image ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 pt-6 lg:pt-8 border-t border-[var(--studio-terracotta)]/20">
            <div className="flex-1 w-full lg:w-auto">
              {previousProject && (
                <Link href={`/project/${previousProject.id}`} className="block w-full lg:w-auto">
                  <Button
                    variant="ghost"
                    className="text-[var(--studio-text)] hover:text-[var(--studio-terracotta)] hover:bg-[var(--studio-terracotta)]/10 w-full lg:w-auto justify-start"
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    <div className="text-left">
                      <div className="text-caption text-[var(--studio-text-light)]">Previous</div>
                      <div className="font-body font-medium">{previousProject.title}</div>
                    </div>
                  </Button>
                </Link>
              )}
            </div>
            <div className="flex-1 w-full lg:w-auto text-left lg:text-right">
              {nextProject && (
                <Link href={`/project/${nextProject.id}`} className="block w-full lg:w-auto">
                  <Button
                    variant="ghost"
                    className="text-[var(--studio-text)] hover:text-[var(--studio-terracotta)] hover:bg-[var(--studio-terracotta)]/10 w-full lg:w-auto justify-start lg:justify-end"
                  >
                    <div className="text-left lg:text-right">
                      <div className="text-caption text-[var(--studio-text-light)]">Next</div>
                      <div className="font-body font-medium">{nextProject.title}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
