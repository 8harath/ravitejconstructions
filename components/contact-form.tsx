"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="max-w-6xl mx-auto px-4 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div className="space-y-8">
          <div>
            <h2 className="text-heading font-heading text-[var(--studio-text)] mb-4">Get in Touch</h2>
            <p className="text-body text-[var(--studio-text-light)] leading-relaxed">
              Ready to start your next project? We'd love to hear from you. Get in touch with our team 
              to discuss your architectural and construction needs.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[var(--studio-terracotta)] rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-subheading font-heading text-[var(--studio-text)] mb-1">Address</h3>
                <p className="text-caption text-[var(--studio-text-light)]">
                  No. 32, Ground Floor, 3rd Cross<br />
                  United Streets, Narayan Nagar 3rd Block<br />
                  Dodkallsandra, Bengaluru 560062
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[var(--studio-terracotta)] rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-subheading font-heading text-[var(--studio-text)] mb-1">Phone</h3>
                <p className="text-caption text-[var(--studio-text-light)]">+91 10:30-5:30</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[var(--studio-terracotta)] rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-subheading font-heading text-[var(--studio-text)] mb-1">Email</h3>
                <p className="text-caption text-[var(--studio-text-light)]">ravitejconstructions@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[var(--studio-terracotta)] rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-subheading font-heading text-[var(--studio-text)] mb-1">Business Hours</h3>
                <p className="text-caption text-[var(--studio-text-light)]">Mon - Sat: 10:30 - 17:30</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <Card className="bg-[var(--studio-beige)] border-[var(--studio-terracotta)]/20">
          <CardHeader>
            <CardTitle className="text-subheading font-heading text-[var(--studio-text)]">Send us a Message</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-caption font-body font-medium text-[var(--studio-text)] mb-2">
                    Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="bg-[var(--studio-beige)] border-[var(--studio-terracotta)]/30 focus:border-[var(--studio-terracotta)] focus:ring-[var(--studio-terracotta)]"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-caption font-body font-medium text-[var(--studio-text)] mb-2">
                    Email *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="bg-[var(--studio-beige)] border-[var(--studio-terracotta)]/30 focus:border-[var(--studio-terracotta)] focus:ring-[var(--studio-terracotta)]"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-caption font-body font-medium text-[var(--studio-text)] mb-2">
                    Phone
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="bg-[var(--studio-beige)] border-[var(--studio-terracotta)]/30 focus:border-[var(--studio-terracotta)] focus:ring-[var(--studio-terracotta)]"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-caption font-body font-medium text-[var(--studio-text)] mb-2">
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="bg-[var(--studio-beige)] border-[var(--studio-terracotta)]/30 focus:border-[var(--studio-terracotta)] focus:ring-[var(--studio-terracotta)]"
                    placeholder="Project inquiry"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-caption font-body font-medium text-[var(--studio-text)] mb-2">
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  className="bg-[var(--studio-beige)] border-[var(--studio-terracotta)]/30 focus:border-[var(--studio-terracotta)] focus:ring-[var(--studio-terracotta)]"
                  placeholder="Tell us about your project requirements..."
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[var(--studio-terracotta)] hover:bg-[var(--studio-terracotta)]/90 text-white"
              >
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
