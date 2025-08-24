import { useEffect } from 'react';

// Define the Instagram window interface
interface InstagramWindow extends Window {
  instgrm?: {
    Embeds: {
      process: () => void;
    };
  };
}

// Simple component that injects the Instagram embed script
const InstagramScriptLoader = () => {
  useEffect(() => {
    // Check if script is already loaded
    if (!document.querySelector('script[src="//www.instagram.com/embed.js"]')) {
      const script = document.createElement('script');
      script.async = true;
      script.src = '//www.instagram.com/embed.js';
      document.body.appendChild(script);
    } else {
      // If the script is loaded but needs to process new embeds
      const instagramWindow = window as InstagramWindow;
      if (instagramWindow.instgrm) {
        instagramWindow.instgrm.Embeds.process();
      }
    }
  }, []);

  return null;
};

export default InstagramScriptLoader;
