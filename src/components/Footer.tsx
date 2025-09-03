import { Instagram, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-navy text-background py-8 sm:py-12">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {/* Brand */}
          <div className="flex flex-col items-center sm:items-start col-span-1 sm:col-span-2 lg:col-span-1">
            <img
              src="/samarpana-logo.png"
              alt="Samarpana Logo"
              className="w-48 sm:w-64 h-36 sm:h-52 object-contain"
            />
          </div>

          {/* Contact Team */}
          <div className="text-center sm:text-left sm:ml-8 lg:ml-0">
            <h4 className="font-semibold text-lg mb-4 sm:mb-6">Contact Our Team</h4>
            <ul className="space-y-4 sm:space-y-5 text-sm">
              <li>
                <div className="flex items-center justify-center sm:justify-start space-x-2 mb-2">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="font-medium text-background">Ankith Khaitan</span>
                </div>
                <a href="tel:+919743114642" className="text-primary hover:text-primary/80 transition-colors block sm:ml-7">
                  +91 97431 14642
                </a>
              </li>
              <li>
                <div className="flex items-center justify-center sm:justify-start space-x-2 mb-2">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="font-medium text-background">Rajat Hariprakash</span>
                </div>
                <a href="tel:+918884200028" className="text-primary hover:text-primary/80 transition-colors block sm:ml-7">
                  +91 88842 00028
                </a>
              </li>
              
              <li className="flex items-center justify-center sm:justify-start space-x-3 mt-5">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                <a href="mailto:samarpana@pesu.edu" className="text-primary hover:text-primary/80 transition-colors">
                  samarpana@pesu.edu
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div className="text-center sm:text-left sm:mr-8 lg:mr-0">
            <h4 className="font-semibold text-lg mb-4 sm:mb-6">Follow Us</h4>
            <div className="flex items-center justify-center sm:justify-start sm:ml-2 mb-6">
              <a 
                href="https://www.instagram.com/samarpana.india" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex flex-col sm:flex-row items-center hover:opacity-90 transition-opacity"
              >
                <div className="scale-125 sm:scale-150 mb-2 sm:mb-0 sm:mr-2">
                  <Instagram className="w-6 h-6 sm:w-8 sm:h-8 text-background" />
                </div>
                <span className="text-primary font-medium text-base sm:text-lg sm:ml-4">@samarpana.india</span>
              </a>
            </div>
            <p className="text-xs sm:text-sm text-center sm:text-left text-background/70">
              Stay updated with our latest initiatives and events.
            </p>
          </div>

          {/* PES University */}
          <div className="text-center sm:text-left space-y-4 sm:space-y-6 sm:ml-6 lg:ml-0">
            <div className="flex flex-col items-center sm:items-start space-y-3 sm:space-y-5">
              <a 
                href="https://pes.edu" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <img 
                  src="/pes_white_logo.png" 
                  alt="PES University Logo" 
                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain"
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

        <div className="border-t border-background/20 mt-8 sm:mt-10 pt-4 sm:pt-6 text-center">
          <p className="text-sm sm:text-base text-background/70 leading-relaxed px-2">
            © 2025 Samarpana Initiative. All rights reserved. | Made with ❤️ by Samarpana Tech Team for our heroes.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;