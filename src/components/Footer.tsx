import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-navy text-background py-12">
      <div className="container mx-auto px-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4">
          {/* Brand */}
          <div className="flex flex-col items-center sm:items-start">
            
              <img
                src="/tricolor-logo.png"
                alt="Samarpana Logo"
                className="w-48 sm:w-64 h-40 sm:h-52 object-contain"
              />
            
          </div>

          {/* Contact Team */}
          <div className="md:ml-8 text-center sm:text-left">
            <h4 className="font-semibold text-lg mb-6">Contact Our Team</h4>
            <ul className="space-y-5 text-sm">
              <li>
                <div className="flex items-center space-x-2 mb-2 justify-center sm:justify-start">
                  <Phone className="w-5 h-5" />
                  <span className="font-medium text-background">Ankith Khaitan</span>
                </div>
                <a href="tel:+919743114642" className="text-primary hover:text-primary/80 transition-colors ml-0 sm:ml-7 block sm:inline">
                  +91 97431 14642
                </a>
              </li>
              <li>
                <div className="flex items-center space-x-2 mb-2 justify-center sm:justify-start">
                  <Phone className="w-5 h-5" />
                  <span className="font-medium text-background">Rajat Hariprakash</span>
                </div>
                <a href="tel:+918884200028" className="text-primary hover:text-primary/80 transition-colors ml-0 sm:ml-7 block sm:inline">
                  +91 88842 00028
                </a>
              </li>
              
              <li className="flex items-center space-x-3 mt-5 justify-center sm:justify-start">
                <Mail className="w-5 h-5" />
                <a href="mailto:samarpana@pesu.edu" className="text-primary hover:text-primary/80 transition-colors">
                  samarpana@pesu.edu
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div className="md:mr-8">
            <h4 className="font-semibold text-lg mb-6">Follow Us</h4>
            <div className="flex items-start ml-2 mb-6">
              <a 
                href="https://www.instagram.com/samarpana.india" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex flex-row items-center hover:opacity-90 transition-opacity"
              >
                <div className="scale-150 mr-2">
                  <Instagram className="w-8 h-8 text-background" />
                </div>
                <span className="text-primary font-medium text-lg ml-4">@samarpana.india</span>
              </a>
            </div>
            <p className="text-sm text-center text-background/70">
              Stay updated with our latest initiatives and events.
            </p>
          </div>

          {/* PES University */}
          <div className="space-y-6 md:ml-6">
            
            <div className="flex flex-col items-start space-y-5">
              <a 
                href="https://pes.edu" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <img 
                  src="/pes_white_logo.png" 
                  alt="PES University Logo" 
                  className="w-24 h-24 object-contain"
                />
              </a>
              <div className="mt-2">
                <a 
                  href="https://pes.edu" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  <p className="text-base font-medium text-background">PES University</p>
                  <p className="text-sm text-background/60 mt-2">Bengaluru, Karnataka</p>
                  <p className="text-sm text-background/60 mt-2">Supporting student initiatives</p>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-10 pt-6 text-center">
          <p className="text-base text-background/70">
            © 2025 Samarpana Initiative. All rights reserved. | Made with ❤️ by Samarpana Tech Team for our heroes.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;