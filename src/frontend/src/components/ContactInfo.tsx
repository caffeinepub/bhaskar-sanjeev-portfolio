import { Mail, Phone } from 'lucide-react';

export default function ContactInfo() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-6 hover-lift">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
            <Phone className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Phone</h3>
            <a
              href="tel:+917275040351"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              +91 7275040351
            </a>
          </div>
        </div>
      </div>

      <div className="glass-card p-6 hover-lift">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
            <Mail className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2">Email</h3>
            <a
              href="mailto:bhaskarsanjeev56@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors break-all"
            >
              bhaskarsanjeev56@gmail.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
