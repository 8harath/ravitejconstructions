import Sidebar from "@/components/sidebar"
import MobileSidebar from "@/components/mobile-sidebar"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function PeoplePage() {
  const teamMembers = [
    {
      name: "Ravi Tej",
      position: "Founder & Managing Director",
      experience: "15+ Years",
      expertise: "Project Management, Construction Planning",
      description: "With over 15 years of experience in the construction industry, Ravi leads our team with a vision for excellence and innovation in every project."
    },
    {
      name: "Priya Sharma",
      position: "Senior Architect",
      experience: "12+ Years",
      expertise: "Architectural Design, Space Planning",
      description: "Priya brings creative vision and technical expertise to our projects, ensuring that every design is both beautiful and functional."
    },
    {
      name: "Rajesh Kumar",
      position: "Project Manager",
      experience: "10+ Years",
      expertise: "Construction Management, Quality Control",
      description: "Rajesh oversees project execution with meticulous attention to detail, ensuring timely delivery and superior quality standards."
    },
    {
      name: "Anita Reddy",
      position: "Design Consultant",
      experience: "8+ Years",
      expertise: "Interior Design, Material Selection",
      description: "Anita specializes in creating stunning interior spaces that complement our architectural designs and enhance the overall project experience."
    },
    {
      name: "Suresh Patel",
      position: "Site Engineer",
      experience: "6+ Years",
      expertise: "Structural Engineering, Site Supervision",
      description: "Suresh ensures that all construction activities meet engineering standards and safety requirements while maintaining project timelines."
    },
    {
      name: "Meera Singh",
      position: "Client Relations Manager",
      experience: "5+ Years",
      expertise: "Client Communication, Project Coordination",
      description: "Meera serves as the primary point of contact for our clients, ensuring smooth communication and exceptional service throughout the project lifecycle."
    }
  ]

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
                Our Team
              </h1>
              <p className="text-body text-[var(--studio-text-light)] max-w-3xl mx-auto leading-relaxed">
                Meet the dedicated professionals who bring expertise, passion, and commitment to every project we undertake.
              </p>
            </div>

            {/* Team Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center space-y-2">
                <div className="text-2xl font-heading font-semibold text-[var(--studio-terracotta)]">50+</div>
                <p className="text-caption text-[var(--studio-text-light)]">Projects Completed</p>
              </div>
              <div className="text-center space-y-2">
                <div className="text-2xl font-heading font-semibold text-[var(--studio-terracotta)]">15+</div>
                <p className="text-caption text-[var(--studio-text-light)]">Years Experience</p>
              </div>
              <div className="text-center space-y-2">
                <div className="text-2xl font-heading font-semibold text-[var(--studio-terracotta)]">100%</div>
                <p className="text-caption text-[var(--studio-text-light)]">Client Satisfaction</p>
              </div>
              <div className="text-center space-y-2">
                <div className="text-2xl font-heading font-semibold text-[var(--studio-terracotta)]">6</div>
                <p className="text-caption text-[var(--studio-text-light)]">Core Team Members</p>
              </div>
            </div>

            {/* Team Members */}
            <div className="space-y-8">
              <h2 className="text-heading text-[var(--studio-text)] text-center">Core Team</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {teamMembers.map((member, index) => (
                  <Card key={index} className="bg-[var(--studio-beige)] border-[var(--studio-terracotta)]/20 hover:shadow-lg transition-shadow">
                    <CardContent className="p-6 space-y-4">
                      <div className="text-center space-y-3">
                        <div className="w-20 h-20 bg-[var(--studio-terracotta)] rounded-full flex items-center justify-center mx-auto">
                          <span className="text-white font-bold text-xl">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-subheading font-heading text-[var(--studio-text)]">{member.name}</h3>
                          <p className="text-caption text-[var(--studio-terracotta)] font-body font-medium">{member.position}</p>
                          <p className="text-caption text-[var(--studio-text-light)]">{member.experience}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div>
                          <span className="text-caption font-body font-medium text-[var(--studio-text)]">Expertise:</span>
                          <p className="text-caption text-[var(--studio-text-light)]">{member.expertise}</p>
                        </div>
                        <p className="text-caption text-[var(--studio-text-light)] leading-relaxed">
                          {member.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Company Culture */}
            <div className="space-y-8">
              <h2 className="text-heading text-[var(--studio-text)] text-center">Our Culture</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-subheading font-heading text-[var(--studio-text)]">Collaborative Excellence</h3>
                    <p className="text-body text-[var(--studio-text-light)] leading-relaxed">
                      We believe that the best projects emerge from collaborative efforts. Our team works closely together, 
                      sharing knowledge and expertise to deliver exceptional results for our clients.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-subheading font-heading text-[var(--studio-text)]">Continuous Learning</h3>
                    <p className="text-body text-[var(--studio-text-light)] leading-relaxed">
                      The construction industry is constantly evolving. We invest in our team's professional development 
                      to stay ahead of the latest trends, technologies, and best practices.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-subheading font-heading text-[var(--studio-text)]">Client-Centric Approach</h3>
                    <p className="text-body text-[var(--studio-text-light)] leading-relaxed">
                      Every decision we make is guided by our commitment to client satisfaction. We listen, understand, 
                      and deliver solutions that exceed expectations.
                    </p>
                  </div>
                </div>
                
                <div className="aspect-[4/3] bg-[var(--studio-terracotta)]/10 rounded-lg flex items-center justify-center">
                  <div className="text-center text-[var(--studio-text-light)]">
                    <div className="text-4xl mb-4">🤝</div>
                    <p className="text-body font-body font-medium">Building Together</p>
                    <p className="text-caption">Teamwork Makes the Dream Work</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Join Our Team */}
            <Card className="bg-[var(--studio-terracotta)] text-white">
              <CardContent className="p-8 text-center space-y-4">
                <h2 className="text-heading font-heading">Join Our Growing Team</h2>
                <p className="text-body opacity-90 max-w-2xl mx-auto">
                  Are you passionate about construction and design? We're always looking for talented individuals 
                  who share our commitment to excellence and innovation.
                </p>
                <Button 
                  variant="outline" 
                  className="bg-transparent border-white text-white hover:bg-white hover:text-[var(--studio-terracotta)]"
                >
                  View Open Positions
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
        <Footer />
      </main>
    </div>
  )
}
