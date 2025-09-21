import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedLogo from "./AnimatedLogo";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Events", href: "/events" },
    // { name: "Team", href: "/team" },
    { name: "Sponsors", href: "/sponsors" },
    { name: "Contact", href: "/contact" },
    { name: "Code of Honour 2.0", href: "/hackathon" },
    { name: "Ticketing", href: "https://samarpana-project.onrender.com/", external: true },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="w-28 sm:w-32 flex-shrink-0">
            <AnimatedLogo size="xl" showText={false} />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center justify-center flex-1 space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="text-base font-medium text-foreground hover:text-primary transition-colors duration-200 relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* PES Logo */}
          <div className="hidden md:flex items-center w-32 justify-end">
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
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden flex-shrink-0"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-sm animate-slide-down fixed w-full left-0 right-0">
            <nav className="py-4 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="block px-4 py-3 text-base font-medium text-foreground hover:text-primary hover:bg-accent/50 transition-colors duration-200 text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              {/* PES Logo for mobile */}
              <div className="px-4 py-2 mt-4 border-t border-border/50">
                <a 
                  href="https://pes.edu" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
                >
                  <img 
                    src="/pesu-emailer-logo.png" 
                    alt="PES University Logo" 
                    className="w-8 h-8 object-contain"
                  />
                  <span className="text-sm text-muted-foreground">PES University</span>
                </a>
              </div>
            </nav>
            
            {/* Mobile PES Logo */}
            <div className="flex justify-center py-3 border-t border-border">
              <a 
                href="https://pes.edu" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
              >
                <img 
                  src="/pesu-emailer-logo.png" 
                  alt="PES University Logo" 
                  className="w-16 h-16 object-contain"
                />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;