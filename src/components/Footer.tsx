import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Linkedin, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-coral rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <span className="font-heading text-xl font-bold text-foreground">
                Clickopus
              </span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              Performance marketing, content, and websites — built to convert.
            </p>
            
            {/* Primary CTA */}
            <div className="space-y-4 mb-6">
            <a 
              href="https://wa.me/919910774419?text=Hey%20there!%20Can%20you%20send%20the%20proposal?" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="default" className="btn-coral-hover">
                Get a Proposal
              </Button>
            </a>
              <div className="flex flex-col sm:flex-row gap-3">
                <a 
                  href="tel:+919910774419" 
                  className="flex items-center space-x-2 text-foreground hover:text-coral transition-colors group"
                >
                  <Phone className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="font-medium">+91 99107 74419</span>
                </a>
                <a 
                  href="tel:+918447688880" 
                  className="flex items-center space-x-2 text-foreground hover:text-coral transition-colors group"
                >
                  <Phone className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span className="font-medium">+91 84476 88880</span>
                </a>
              </div>
              
              {/* WhatsApp Links */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a 
                  href="https://wa.me/919910774419?text=Hey%20there!%20Can%20you%20send%20the%20proposal?" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-emerald hover:text-emerald/80 transition-colors font-medium group"
                >
                  <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>WhatsApp: +91 99107 74419</span>
                </a>
                <a 
                  href="https://wa.me/918447688880?text=Hey%20there!%20Can%20you%20send%20the%20proposal?" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-emerald hover:text-emerald/80 transition-colors font-medium group"
                >
                  <MessageCircle className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>WhatsApp: +91 84476 88880</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">
              Quick Links
            </h3>
            <nav className="space-y-3">
              <Link 
                to="/" 
                className="block text-muted-foreground hover:text-coral transition-colors"
              >
                Home
              </Link>
              <Link 
                to="/services" 
                className="block text-muted-foreground hover:text-coral transition-colors"
              >
                Services
              </Link>
              <Link 
                to="/about" 
                className="block text-muted-foreground hover:text-coral transition-colors"
              >
                About
              </Link>
            </nav>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">
              Connect
            </h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <span className="text-sm">info.clickopus@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Gurugram, India</span>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <a 
                href="https://www.linkedin.com/company/108452567/admin/dashboard/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 text-muted-foreground hover:text-coral hover:bg-coral/10 rounded-lg transition-all group"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="https://www.instagram.com/clickopus.in?igsh=M3BsZmFtZm9heWc5" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 text-muted-foreground hover:text-coral hover:bg-coral/10 rounded-lg transition-all group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Clickopus. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <Link 
              to="/privacy" 
              className="text-muted-foreground hover:text-coral transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;