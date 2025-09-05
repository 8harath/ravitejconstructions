import { notFound } from "next/navigation"
import Sidebar from "@/components/sidebar"
import MobileSidebar from "@/components/mobile-sidebar"
import ProjectDetail from "@/components/project-detail"
import Footer from "@/components/footer"

// Sample project data - in a real app this would come from a database
const projects = [
  // Residential Projects
  {
    id: 1,
    title: "Century Renata",
    category: "Residential",
    year: "2024",
    location: "Bengaluru",
    client: "Century Real Estate Holdings",
    team: "Ravi Tejas, Senior Architects Team",
    area: "12,000 sq ft",
    cost: "₹2.5 Cr",
    consultants: "Structural: RCC Engineers, MEP: Modern Systems",
    contractor: "RTC Construction Team",
    description:
      "Modern residential complex with contemporary design elements and sustainable features. The project integrates green building technologies with aesthetic appeal, creating a harmonious blend of functionality and beauty for urban living.",
    heroImage: "/modern-residential-exterior.png",
    gallery: [
      "/modern-residential-exterior.png",
      "/luxury-modern-interior-design.jpg",
      "/modern-industrial-workspace-interior.jpg",
    ],
  },
  {
    id: 2,
    title: "J P Nagar",
    category: "Residential",
    year: "2023",
    location: "Bengaluru",
    client: "Private Developer",
    team: "Ravi Tejas, Design Team",
    area: "8,500 sq ft",
    cost: "₹1.8 Cr",
    consultants: "Structural: JP Engineers, Electrical: Power Solutions",
    contractor: "RTC Construction Team",
    description:
      "Elegant residential development in the heart of JP Nagar with premium amenities. The design focuses on maximizing natural light and ventilation while providing modern living spaces for families.",
    heroImage: "/contemporary-cultural-center.png",
    gallery: [
      "/contemporary-cultural-center.png",
      "/architectural-competition-design-concept.jpg",
      "/futuristic-architectural-concept-design.jpg",
    ],
  },
  {
    id: 3,
    title: "Anupama Rao",
    category: "Residential",
    year: "2024",
    location: "Bengaluru",
    client: "Anupama Rao",
    team: "Ravi Tejas, Custom Design Team",
    area: "4,200 sq ft",
    cost: "₹95 L",
    consultants: "Interior: Custom Interiors, Landscape: Green Spaces",
    contractor: "RTC Construction Team",
    description:
      "Custom residential design tailored to client's lifestyle and preferences. This bespoke home features personalized spaces, premium finishes, and thoughtful integration with the surrounding landscape.",
    heroImage: "/modern-industrial-workspace-interior.jpg",
    gallery: [
      "/modern-industrial-workspace-interior.jpg",
      "/modern-residential-exterior.png",
      "/contemporary-cultural-center.png",
    ],
  },
  {
    id: 4,
    title: "Farm House - Shranga Patna",
    category: "Residential",
    year: "2023",
    location: "Shranga Patna",
    client: "Private Family",
    team: "Ravi Tejas, Rural Design Specialists",
    area: "6,800 sq ft",
    cost: "₹1.2 Cr",
    consultants: "Landscape: Rural Landscapes, Water: Bore Systems",
    contractor: "Local Construction Partners",
    description:
      "Serene farmhouse design blending traditional and modern architectural elements. The project emphasizes connection with nature, sustainable practices, and comfortable rural living while maintaining contemporary amenities.",
    heroImage: "/luxury-modern-interior-design.jpg",
    gallery: [
      "/luxury-modern-interior-design.jpg",
      "/modern-industrial-workspace-interior.jpg",
      "/futuristic-architectural-concept-design.jpg",
    ],
  },
  {
    id: 5,
    title: "Naryan Nagar",
    category: "Residential",
    year: "In Progress",
    location: "Bengaluru",
    client: "Naryan Developers",
    team: "Ravi Tejas, Project Development Team",
    area: "15,000 sq ft",
    cost: "₹3.2 Cr",
    consultants: "Structural: Advanced Engineering, MEP: Tech Systems",
    contractor: "RTC Construction Team",
    description:
      "Ongoing residential project featuring innovative design solutions and modern amenities. This development showcases the latest in sustainable construction practices and smart home integration.",
    heroImage: "/architectural-competition-design-concept.jpg",
    gallery: [
      "/architectural-competition-design-concept.jpg",
      "/futuristic-architectural-concept-design.jpg",
      "/contemporary-cultural-center.png",
    ],
  },
  {
    id: 6,
    title: "HRBR Layout - Apartment",
    category: "Residential",
    year: "2024",
    location: "Bengaluru",
    client: "HRBR Developers",
    team: "Ravi Tejas, Urban Planning Team",
    area: "22,000 sq ft",
    cost: "₹4.5 Cr",
    consultants: "Urban Planning: City Planners, Green Building: Eco Consultants",
    contractor: "RTC Construction Team",
    description:
      "Contemporary apartment complex with focus on community living and green spaces. The design prioritizes sustainable living, community interaction, and modern urban lifestyle needs.",
    heroImage: "/futuristic-architectural-concept-design.jpg",
    gallery: [
      "/futuristic-architectural-concept-design.jpg",
      "/architectural-competition-design-concept.jpg",
      "/modern-residential-exterior.png",
    ],
  },
  // Commercial Projects
  {
    id: 7,
    title: "Saddless International",
    category: "Commercial",
    year: "2024",
    location: "Bengaluru",
    client: "Saddless International Ltd",
    team: "Ravi Tejas, Commercial Design Team",
    area: "18,000 sq ft",
    cost: "₹3.8 Cr",
    consultants: "MEP: Commercial Systems, IT: Tech Infrastructure",
    contractor: "RTC Construction Team",
    description:
      "Modern commercial space designed for international business operations. The facility features flexible office layouts, advanced technology integration, and professional meeting spaces.",
    heroImage: "/modern-residential-exterior.png",
    gallery: [
      "/modern-residential-exterior.png",
      "/luxury-modern-interior-design.jpg",
      "/modern-industrial-workspace-interior.jpg",
    ],
  },
  {
    id: 8,
    title: "Studio Saddles - SS",
    category: "Commercial",
    year: "2023",
    location: "Bengaluru",
    client: "Studio Saddles",
    team: "Ravi Tejas, Creative Spaces Team",
    area: "5,500 sq ft",
    cost: "₹1.1 Cr",
    consultants: "Acoustic: Sound Design, Lighting: Creative Lighting",
    contractor: "Specialized Studio Contractors",
    description:
      "Creative studio space with flexible layouts and contemporary design aesthetics. The design supports various creative activities with adaptable spaces, excellent acoustics, and inspiring work environments.",
    heroImage: "/contemporary-cultural-center.png",
    gallery: [
      "/contemporary-cultural-center.png",
      "/architectural-competition-design-concept.jpg",
      "/futuristic-architectural-concept-design.jpg",
    ],
  },
  {
    id: 9,
    title: "SKF India",
    category: "Commercial",
    year: "2024",
    location: "Bengaluru",
    client: "SKF India Limited",
    team: "Ravi Tejas, Industrial Design Team",
    area: "35,000 sq ft",
    cost: "₹6.2 Cr",
    consultants: "Industrial: Manufacturing Consultants, Safety: Industrial Safety",
    contractor: "Industrial Construction Specialists",
    description:
      "Industrial commercial facility designed for manufacturing and office operations. The project combines efficient production spaces with modern office areas, emphasizing safety, productivity, and employee comfort.",
    heroImage: "/modern-industrial-workspace-interior.jpg",
    gallery: [
      "/modern-industrial-workspace-interior.jpg",
      "/modern-residential-exterior.png",
      "/contemporary-cultural-center.png",
    ],
  },
  // Hospitality Projects
  {
    id: 10,
    title: "Mandara Wedding Venue",
    category: "Hospitality",
    year: "2023",
    location: "Bengaluru",
    client: "Mandara Events",
    team: "Ravi Tejas, Hospitality Design Team",
    area: "12,500 sq ft",
    cost: "₹2.8 Cr",
    consultants: "Landscape: Event Landscapes, Catering: Kitchen Design",
    contractor: "Event Venue Specialists",
    description:
      "Elegant wedding venue with traditional architecture and modern amenities. The design creates magical spaces for celebrations while ensuring practical functionality for large events and gatherings.",
    heroImage: "/luxury-modern-interior-design.jpg",
    gallery: [
      "/luxury-modern-interior-design.jpg",
      "/modern-industrial-workspace-interior.jpg",
      "/futuristic-architectural-concept-design.jpg",
    ],
  },
  {
    id: 11,
    title: "Sunset Valley Homestay - SSVH",
    category: "Hospitality",
    year: "2024",
    location: "Karnataka",
    client: "Sunset Valley Tourism",
    team: "Ravi Tejas, Hospitality & Tourism Team",
    area: "8,200 sq ft",
    cost: "₹1.6 Cr",
    consultants: "Tourism: Hospitality Consultants, Landscape: Natural Landscapes",
    contractor: "Rural Construction Partners",
    description:
      "Boutique homestay offering authentic local experience with modern comfort. The design integrates traditional Karnataka architecture with contemporary amenities, creating a unique hospitality experience in natural surroundings.",
    heroImage: "/architectural-competition-design-concept.jpg",
    gallery: [
      "/architectural-competition-design-concept.jpg",
      "/futuristic-architectural-concept-design.jpg",
      "/contemporary-cultural-center.png",
    ],
  },
]

export default function ProjectPage({ params }: { params: { id: string } }) {
  const projectId = Number.parseInt(params.id)
  const project = projects.find((p) => p.id === projectId)

  if (!project) {
    notFound()
  }

  const currentIndex = projects.findIndex((p) => p.id === projectId)
  const previousProject = currentIndex > 0 ? projects[currentIndex - 1] : null
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null

  return (
    <div className="flex min-h-screen bg-[var(--studio-beige)]">
      <Sidebar />
      <MobileSidebar />
      <main className="flex-1 lg:ml-80 bg-[var(--studio-beige)]">
        <ProjectDetail project={project} previousProject={previousProject} nextProject={nextProject} />
        <Footer />
      </main>
    </div>
  )
}
