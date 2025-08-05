import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-tricolor rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-primary-foreground">S</span>
              </div>
              <span className="text-xl font-playfair font-semibold">Samarpana</span>
            </div>
            <p className="text-sm text-background/80 leading-relaxed">
              Honoring our martyrs by supporting their families and keeping their legacy alive.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="text-background/80 hover:text-primary transition-colors">Home</a></li>
              <li><a href="#about" className="text-background/80 hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#events" className="text-background/80 hover:text-primary transition-colors">Events</a></li>
              <li><a href="#team" className="text-background/80 hover:text-primary transition-colors">Our Team</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span className="text-background/80">contact@samarpana.org</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span className="text-background/80">+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span className="text-background/80">Mumbai, Maharashtra</span>
              </li>
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-3 mb-4">
              <Button size="sm" variant="ghost" className="text-background hover:bg-primary hover:text-primary-foreground p-2">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="ghost" className="text-background hover:bg-primary hover:text-primary-foreground p-2">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="ghost" className="text-background hover:bg-primary hover:text-primary-foreground p-2">
                <Linkedin className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-background/60">
              Stay updated with our latest initiatives and events.
            </p>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 text-center">
          <p className="text-sm text-background/60">
            © 2024 Samarpana Initiative. All rights reserved. | Made with ❤️ by students for our heroes.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;