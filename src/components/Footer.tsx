import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            
              <img 
                src="/samarpana-logo.png" 
                alt="Samarpana Logo" 
                className="w-20 h-20" 
              />
            
            <p className="text-sm text-background/80 leading-relaxed">
              Honoring our martyrs by supporting their families and keeping their legacy alive.
            </p>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm text-background/80">PES University, Bengaluru, Karnataka</span>
            </div>
          </div>

          {/* Contact Team */}
          <div>
            <h4 className="font-semibold mb-4">Contact Our Team</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <div className="flex items-center space-x-2 mb-1">
                  <Phone className="w-4 h-4" />
                  <span className="font-medium text-background">Ankith Khaitan</span>
                </div>
                <a href="tel:+919743114642" className="text-primary hover:text-primary/80 transition-colors ml-6">
                  +91 97431 14642
                </a>
              </li>
              <li>
                <div className="flex items-center space-x-2 mb-1">
                  <Phone className="w-4 h-4" />
                  <span className="font-medium text-background">Rajat Hariprakash</span>
                </div>
                <a href="tel:+918884200028" className="text-primary hover:text-primary/80 transition-colors ml-6">
                  +91 88842 00028
                </a>
              </li>
              <li>
                <div className="flex items-center space-x-2 mb-1">
                  <Phone className="w-4 h-4" />
                  <span className="font-medium text-background">Rohan</span>
                </div>
                <a href="tel:+916360738746" className="text-primary hover:text-primary/80 transition-colors ml-6">
                  +91 63607 38746
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:samarpana@pesu.edu" className="text-primary hover:text-primary/80 transition-colors">
                  samarpana@pesu.edu
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-3 mb-4">
              <a 
                href="https://www.instagram.com/samarpana.india" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center" // Added this class
              >
                <Button 
                  size="sm" 
                  variant="ghost" 
                  className="text-background hover:bg-primary hover:text-primary-foreground p-2 flex items-center justify-center" // Added flex utilities
                >
                  <Instagram className="w-5 h-5" /> {/* Slightly increased icon size */}
                </Button>
              </a>
            </div>
            <p className="text-xs text-background/60">
              Stay updated with our latest initiatives and events.
            </p>
          </div>

          {/* PES University */}
          <div className="space-y-4">
            <h4 className="font-semibold mb-4">University Partner</h4>
            <div className="flex flex-col items-start space-y-3">
              <a 
                href="https://pes.edu" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <img 
                  src="/pesu-emailer-logo.png" 
                  alt="PES University Logo" 
                  className="w-20 h-20 object-contain"
                />
              </a>
              <div>
                <a 
                  href="https://pes.edu" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  <p className="text-sm font-medium text-background">PES University</p>
                  <p className="text-xs text-background/60">Bengaluru, Karnataka</p>
                  <p className="text-xs text-background/60 mt-1">Supporting student initiatives</p>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 text-center">
          <p className="text-sm text-background/60">
            © 2025 Samarpana Initiative. All rights reserved. | Made with ❤️ by Samarpana Tech Team for our heroes.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;