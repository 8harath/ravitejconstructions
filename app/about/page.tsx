import Sidebar from "@/components/sidebar"
import MobileSidebar from "@/components/mobile-sidebar"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen bg-[var(--studio-beige)]">
      <Sidebar />
      <MobileSidebar />
      <main className="flex-1 lg:ml-80 bg-[var(--studio-beige)]">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 py-12">
          <div className="space-y-12">
            {/* Hero Section */}
            <div className="text-center space-y-6">
              <h1 className="text-display text-[var(--studio-text)]">
                About Ravi Tej Constructions
              </h1>
              <p className="text-body text-[var(--studio-text-light)] max-w-3xl mx-auto leading-relaxed">
                Building dreams into reality with innovative design, quality construction, and unwavering commitment to excellence.
              </p>
            </div>

            {/* Company Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-heading text-[var(--studio-text)]">Our Story</h2>
                <div className="space-y-4 text-body text-[var(--studio-text-light)] leading-relaxed">
                  <p>
                    Founded with a vision to transform the construction landscape in Bengaluru, Ravi Tej Constructions 
                    has been at the forefront of delivering exceptional residential, commercial, and hospitality projects 
                    since our inception.
                  </p>
                  <p>
                    Our journey began with a simple belief: that every project should reflect the unique needs and 
                    aspirations of our clients while maintaining the highest standards of quality and craftsmanship.
                  </p>
                  <p>
                    Today, we stand as a trusted name in the construction industry, known for our innovative approach, 
                    attention to detail, and commitment to sustainable building practices.
                  </p>
                </div>
              </div>
              <div className="aspect-[4/3] bg-[var(--studio-terracotta)]/10 rounded-lg flex items-center justify-center">
                <div className="text-center text-[var(--studio-text-light)]">
                  <div className="text-4xl font-heading font-semibold text-[var(--studio-terracotta)] mb-2">RTC</div>
                  <p className="text-body font-body">Building Excellence Since Day One</p>
                </div>
              </div>
            </div>

            {/* Values & Mission */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="bg-[var(--studio-beige)] border-[var(--studio-terracotta)]/20">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-[var(--studio-terracotta)] rounded-full flex items-center justify-center mx-auto">
                    <span className="text-2xl text-white font-bold">Q</span>
                  </div>
                  <h3 className="text-subheading font-heading text-[var(--studio-text)]">Quality</h3>
                  <p className="text-caption text-[var(--studio-text-light)]">
                    We never compromise on quality. Every project is executed with precision and attention to detail.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-[var(--studio-beige)] border-[var(--studio-terracotta)]/20">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-[var(--studio-terracotta)] rounded-full flex items-center justify-center mx-auto">
                    <span className="text-2xl text-white font-bold">I</span>
                  </div>
                  <h3 className="text-subheading font-heading text-[var(--studio-text)]">Innovation</h3>
                  <p className="text-caption text-[var(--studio-text-light)]">
                    We embrace new technologies and innovative construction methods to deliver cutting-edge solutions.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-[var(--studio-beige)] border-[var(--studio-terracotta)]/20">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-[var(--studio-terracotta)] rounded-full flex items-center justify-center mx-auto">
                    <span className="text-2xl text-white font-bold">T</span>
                  </div>
                  <h3 className="text-subheading font-heading text-[var(--studio-text)]">Trust</h3>
                  <p className="text-caption text-[var(--studio-text-light)]">
                    Building lasting relationships through transparency, reliability, and exceptional service.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Services */}
            <div className="space-y-8">
              <h2 className="text-heading text-[var(--studio-text)] text-center">What We Do</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-[var(--studio-terracotta)] rounded-lg flex items-center justify-center mx-auto">
                    <span className="text-white font-bold text-lg">🏠</span>
                  </div>
                  <h3 className="text-subheading font-heading text-[var(--studio-text)]">Residential Projects</h3>
                  <p className="text-caption text-[var(--studio-text-light)]">
                    From individual homes to apartment complexes, we create living spaces that combine comfort, functionality, and aesthetic appeal.
                  </p>
                </div>

                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-[var(--studio-terracotta)] rounded-lg flex items-center justify-center mx-auto">
                    <span className="text-white font-bold text-lg">🏢</span>
                  </div>
                  <h3 className="text-subheading font-heading text-[var(--studio-text)]">Commercial Projects</h3>
                  <p className="text-caption text-[var(--studio-text-light)]">
                    Modern office spaces, retail complexes, and industrial facilities designed to meet business needs and enhance productivity.
                  </p>
                </div>

                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-[var(--studio-terracotta)] rounded-lg flex items-center justify-center mx-auto">
                    <span className="text-white font-bold text-lg">🏨</span>
                  </div>
                  <h3 className="text-subheading font-heading text-[var(--studio-text)]">Hospitality Projects</h3>
                  <p className="text-caption text-[var(--studio-text-light)]">
                    Wedding venues, homestays, and hospitality spaces that create memorable experiences for guests and visitors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    </div>
  )
}
