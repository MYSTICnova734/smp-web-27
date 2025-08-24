import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect } from "react";

const About = () => {
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  
  // Function to handle video play click
  const handlePlayVideo = () => {
    setVideoPlaying(true);
  };
  
  // Reset video state when component unmounts to prevent memory leaks
  useEffect(() => {
    return () => {
      setVideoPlaying(false);
      setVideoLoaded(false);
    };
  }, []);

  return (
    <section id="about" className="py-8 md:py-10 bg-background">
      <div className="container mx-auto px-3">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-6">
            <h2 className="text-3xl md:text-5xl font-playfair font-bold text-foreground mb-3">
              About <span className="text-primary">Samarpana</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-justify px-2">
              Our mission is to bridge the gap between society and the families of our heroes, 
              ensuring they receive the support and recognition they deserve.
            </p>
          </div>

          {/* Main Content - Text and Video Side by Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-6">
            {/* Left Side - Text Content */}
            <div className="space-y-4">
              <h3 className="text-2xl font-playfair font-semibold text-foreground lg:text-left text-center mb-2">
                Our Story
              </h3>
              <p className="text-muted-foreground leading-relaxed text-justify">
                Samarpana is a student initiative that aims to raise awareness in
                our society about the costs of freedom and to show our appreciation to those who
                put their lives on the line so that we can live in peace.
              </p>
              <p className="text-muted-foreground leading-relaxed text-justify">
                It is our duty as the next generation to express our appreciation for the sacrifices and hardships 
                made by those who have given their lives for the country. Every year, we commemorate them
                by holding a variety of fundraising activities with the goal of bringing joy to, and honouring, 
                the lives of the martyrs' families.
              </p>
              <p className="text-muted-foreground leading-relaxed text-justify">
                We believe that the true essence of patriotism lies not just in celebrating our freedom but in acknowledging the price at which it comes. Our team works tirelessly to organize events that not only raise funds but also create awareness about the stories of bravery that often go untold.
              </p>
            </div>
            
            {/* Right Side - Video Embed with Thumbnail */}
            <div className="flex items-center justify-center">
              <div className="w-full h-full rounded-lg overflow-hidden shadow-xl transition-all duration-500 hover:shadow-2xl border border-accent/20">
                <div className="aspect-[16/9] w-full relative bg-black">
                  {/* Custom Thumbnail with Play Button */}
                  {!videoPlaying && (
                    <div 
                      className="absolute inset-0 bg-cover bg-center cursor-pointer" 
                      onClick={handlePlayVideo}
                      style={{
                        backgroundImage: "url('/thumbnail.png')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        filter: "brightness(0.9)"
                      }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-primary/80 flex items-center justify-center shadow-lg transform transition-all duration-300 hover:scale-110 hover:bg-primary group">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-10 h-10 group-hover:w-11 group-hover:h-11 transition-all duration-300">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  
                  
                  {/* Loading Indicator */}
                  {videoPlaying && !videoLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;