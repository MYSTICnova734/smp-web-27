import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import NewsSpotlight from "@/components/NewsSpotlight";
import Footer from "@/components/Footer";
import LoadingPage from "@/components/LoadingPage";
import SocialPopup from "@/components/SocialPopup";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Always show loading page on first visit to home page
    setIsLoading(true);
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    // Add loaded class to body for honour guard animation
    document.body.classList.add('loaded');
  };

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <LoadingPage key="loading" onLoadingComplete={handleLoadingComplete} />
      ) : (
        <div key="main" className="min-h-screen font-inter">
          <Header />
          <Hero />
          <About />
          {/* <NewsSpotlight /> */}
          <Footer />
          <SocialPopup delay={3000} />
        </div>
      )}
    </AnimatePresence>
  );
};

export default Index;
