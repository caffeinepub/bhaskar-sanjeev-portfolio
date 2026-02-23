import { Mail, Phone, MapPin } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import ContactForm from '../components/ContactForm';
import ContactInfo from '../components/ContactInfo';
import MapEmbed from '../components/MapEmbed';

export default function Contact() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Let's discuss your project and bring your vision to life
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <ScrollReveal>
            <div>
              <h2 className="text-3xl font-bold mb-6">Send a Message</h2>
              <ContactForm />
            </div>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal delay={200}>
            <div>
              <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
              <ContactInfo />
              
              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Office Hours</h3>
                <div className="glass-card p-6">
                  <div className="space-y-2 text-muted-foreground">
                    <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p>Saturday: 10:00 AM - 4:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Map Section */}
      <ScrollReveal>
        <section className="container mx-auto px-4 pb-20">
          <h2 className="text-3xl font-bold mb-6 text-center">Location</h2>
          <MapEmbed />
        </section>
      </ScrollReveal>
    </div>
  );
}
