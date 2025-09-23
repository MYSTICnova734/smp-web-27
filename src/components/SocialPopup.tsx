import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface SocialPopupProps {
  delay?: number; // Delay before showing in milliseconds
}

const SocialPopup = ({ 
  delay = 3000 
}: SocialPopupProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  
  useEffect(() => {
    // Check if user has previously dismissed the popup
    // const dismissed = localStorage.getItem("socialPopupDismissed");
    // if (dismissed) {
    //   setIsDismissed(true);
    //   return;
    // }
    
    // Set a timeout to show the popup after specified delay
    const timeoutId = setTimeout(() => {
      setIsVisible(true);
    }, delay);
    
    return () => clearTimeout(timeoutId);
  }, [delay]);
  
  const handleDismiss = () => {
    setIsVisible(false);
    // Remember user's preference for 7 days
    localStorage.setItem("socialPopupDismissed", Date.now().toString());
    setIsDismissed(true);
  };
  
  const handleFollow = () => {
    // Open Instagram in a new tab
    window.open("https://www.instagram.com/samarpana.india/", "_blank");
    handleDismiss();
  };
  
  // Don't render anything if dismissed
  if (isDismissed) return null;
  
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          className="fixed bottom-8 left-8 z-50 bg-white rounded-lg"
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
        >
          <Card className="w-72 shadow-lg border border-primary/20 overflow-hidden bg-card">
            <div className="bg-gradient-to-r from-rose-500 via-purple-500 to-indigo-500 h-1.5" />
            <CardContent className="p-4">
              <div className="flex items-start">
                <div className="flex-1 pt-2">
                  <h4 className="font-semibold text-foreground mb-1">Follow Samarpana</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Stay updated with our events and activities!
                  </p>
                  
                  <div className="flex gap-2">
                    <Button 
                      onClick={handleFollow}
                      className="flex-1 bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 hover:from-pink-600 hover:via-red-600 hover:to-yellow-600"
                      size="sm"
                    >
                      <Instagram className="w-4 h-4 mr-2" />
                      Follow us
                    </Button>
                    
                    <Button 
                      onClick={handleDismiss}
                      variant="ghost" 
                      size="sm"
                      className="flex-none text-muted-foreground hover:text-foreground"
                    >
                      Later
                    </Button>
                  </div>
                </div>
                
                <button
                  onClick={handleDismiss}
                  className="text-muted-foreground hover:text-foreground p-1"
                  aria-label="Close"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SocialPopup;
