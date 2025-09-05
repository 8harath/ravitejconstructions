import { Instagram, Mail, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-[var(--studio-beige)] border-t border-[var(--studio-terracotta)]/20 mt-12">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8">
        <div className="flex flex-col items-center space-y-6">
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 bg-[var(--studio-terracotta)] rounded-full flex items-center justify-center text-white hover:bg-[var(--studio-terracotta)]/80 transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="mailto:ravitejconstructions@gmail.com"
              className="w-10 h-10 bg-[var(--studio-terracotta)] rounded-full flex items-center justify-center text-white hover:bg-[var(--studio-terracotta)]/80 transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 bg-[var(--studio-terracotta)] rounded-full flex items-center justify-center text-white hover:bg-[var(--studio-terracotta)]/80 transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
          <p className="text-sm text-[var(--studio-text-light)] text-center">
            © 2024 Ravi Tejas Constructions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
