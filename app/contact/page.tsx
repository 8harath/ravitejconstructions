import Sidebar from "@/components/sidebar"
import MobileSidebar from "@/components/mobile-sidebar"
import ContactForm from "@/components/contact-form"
import Footer from "@/components/footer"

export default function ContactPage() {
  return (
    <div className="flex min-h-screen bg-[var(--studio-beige)]">
      <Sidebar />
      <MobileSidebar />
      <main className="flex-1 lg:ml-80 bg-[var(--studio-beige)]">
        <ContactForm />
        <Footer />
      </main>
    </div>
  )
}
