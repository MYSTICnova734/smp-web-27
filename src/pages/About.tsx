import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Target, Award, Image } from "lucide-react";
import InstagramScriptLoader from "@/components/InstagramScriptLoader";
import { cn } from "@/lib/utils";

const About = () => {
  
  const values = [
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Compassion",
      description: "We approach every family with empathy and understanding, honouring their sacrifice."
    },
    {
      icon: <Users className="h-8 w-8 text-secondary" />,
      title: "Unity",
      description: "Bringing communities together to support those who served our nation."
    },
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: "Purpose",
      description: "Dedicated to making a meaningful impact in the lives of martyr families."
    },
    {
      icon: <Award className="h-8 w-8 text-secondary" />,
      title: "Honour",
      description: "Preserving the legacy and memory of our brave heroes for future generations."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <style dangerouslySetInnerHTML={{ __html: galleryStyles }} />
      <Header />
      
    <main className="container mx-auto px-3 sm:px-4 md:px-6 py-16 sm:py-20 md:py-24">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background via-accent/5 to-primary/5 py-8 sm:py-10 text-center">
          <div className="container mx-auto px-3 sm:px-4">
            <div className="inline-flex items-center px-3 sm:px-4 py-2 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6">
              Our Story
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-4 sm:mb-6">
              About <span className="text-primary">Samarpana</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-center px-2 sm:px-4">
              A student-led initiative dedicated to honouring our martyrs and supporting their families through meaningful action and community engagement.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-8 sm:py-10">
          <div className="container mx-auto px-3">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-playfair font-bold text-foreground mb-4 sm:mb-6 text-center lg:text-left">
                  Our Mission
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 leading-relaxed text-justify">
                  Samarpana is a student initiative that aims to raise awareness in our society about the costs of freedom and to show our appreciation to those who put their lives on the line so that we can live in peace.
                </p>
                <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 leading-relaxed text-justify">
                  It is our duty as the next generation to express our appreciation for the sacrifices and hardships made by those who have given their lives for the country. Every year, we commemorate them by holding a variety of fundraising activities with the goal of bringing joy to, and honouring, the lives of the martyrs' families.
                </p>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed text-justify">
                  Through fundraising events, awareness campaigns, and direct assistance programs, we work tirelessly to ensure that the families of our brave heroes receive the support they need and the recognition they deserve.
                </p>
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg order-first lg:order-last">
                <img 
                  src="/smp_imgs/family2.jpg" 
                  alt="Supporting Martyr Families" 
                  className="w-full h-48 sm:h-64 lg:h-full object-cover"
                />
              </div>
            </div>
            
            {/* Our Impact Section (Moved Below) */}
            <div className="bg-accent/20 rounded-lg p-4 sm:p-5">
              <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-center lg:text-left">Our Impact</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary">4000+</div>
                  <div className="text-xs sm:text-sm text-muted-foreground leading-tight">Jawans Participation</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-secondary">21%</div>
                  <div className="text-xs sm:text-sm text-muted-foreground leading-tight">Women Participation</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary">1.5 Lakh+</div>
                  <div className="text-xs sm:text-sm text-muted-foreground leading-tight">Social Media Reach</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-secondary">170+</div>
                  <div className="text-xs sm:text-sm text-muted-foreground leading-tight">Families Helped</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary">₹54 Lakhs+</div>
                  <div className="text-xs sm:text-sm text-muted-foreground leading-tight">Funds Raised</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-secondary">3000+</div>
                  <div className="text-xs sm:text-sm text-muted-foreground leading-tight">Footfall Every Run</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-8 sm:py-10 bg-accent/10">
          <div className="container mx-auto px-3">
            <div className="text-center mb-6">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-playfair font-bold text-foreground mb-3">
                Our Values
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto text-center px-2 sm:px-6">
                These core principles guide everything we do and shape our approach to supporting martyr families.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {values.map((value, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-4 sm:p-6">
                    <div className="flex justify-center mb-3 sm:mb-4">
                      {value.icon}
                    </div>
                    <h3 className="font-semibold text-base sm:text-lg mb-2">{value.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground text-center leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-8 sm:py-10">
          <div className="container mx-auto px-3">
            <div className="text-center mb-6">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-foreground mb-3">
                Our <span className="text-primary">Journey</span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                Moments that define our mission and showcase the impact we've made together.
              </p>
              <div className="w-16 sm:w-24 h-1 bg-primary mx-auto mt-4 sm:mt-6"></div>
            </div>
            
            {/* Photo Gallery */}
            <div className="photo-gallery">
              {/* Featured Team Photo */}
              <div className="photo-item large">
                <img 
                  src="/smp_imgs/group-main.jpg" 
                  alt="Samarpana Team Group Photo" 
                  loading="lazy"
                />
              </div>
              
              {/* Law Students */}
              <div className="photo-item tall">
                <img 
                  src="/smp_imgs/law-students.png" 
                  alt="Law Students Group" 
                  loading="lazy"
                />
              </div>
              
              {/* Goats */}
              <div className="photo-item tall">
                <img 
                  src="/smp_imgs/goats.JPG" 
                  alt="Goats at Samarpana Event" 
                  loading="lazy"
                />
              </div>

              {/* Army Fam 1 */}
              <div className="photo-item">
                <img 
                  src="/smp_imgs/army-fam1.jpg" 
                  alt="Army Family 1" 
                  loading="lazy"
                />
              </div>
              
              {/* Army Fam 2 */}
              <div className="photo-item">
                <img 
                  src="/smp_imgs/army-fam2.jpg" 
                  alt="Army Family 2" 
                  loading="lazy"
                />
              </div>
              
              {/* Army Fam 5 */}
              <div className="photo-item">
                <img 
                  src="/smp_imgs/army-fam5.jpg" 
                  alt="Army Family 5" 
                  loading="lazy"
                />
              </div>
              
              {/* Garba Event */}
              <div className="photo-item">
                <img 
                  src="/smp_imgs/garba-view.png" 
                  alt="Garba Event" 
                  loading="lazy"
                />
              </div>
              
              {/* VK Sir Speaking */}
              <div className="photo-item">
                <img 
                  src="/smp_imgs/vk-sir-speaking.jpg" 
                  alt="VK Sir Speaking" 
                  loading="lazy"
                />
              </div>
              
              {/* Flower Felicitation */}
              <div className="photo-item">
                <img 
                  src="/smp_imgs/flower-felicite.jpg" 
                  alt="Flower Felicitation Ceremony" 
                  loading="lazy"
                />
              </div>
              
              {/* VK Sir Sitting */}
              <div className="photo-item wide">
                <img 
                  src="/smp_imgs/vk-sir-sitting.jpg" 
                  alt="VK Sir at Samarpana Event" 
                  loading="lazy"
                />
              </div>
              
              {/* GJ Audi */}
              <div className="photo-item wide">
                <img 
                  src="/smp_imgs/gjb-audi.jpg" 
                  alt="GJ Auditorium Event" 
                  loading="lazy"
                />
              </div>
              
              

              {/* Garba 2 */}
              <div className="photo-item">
                <img 
                  src="/smp_imgs/garba-2.png" 
                  alt="Garba Event 2" 
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Instagram Posts Section */}
        <section className="py-8 sm:py-10 bg-accent/10">
          <div className="container mx-auto px-3">
            <div className="text-center mb-6">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-playfair font-bold text-foreground mb-3">
                Featured Posts
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-2">
                Stay connected with our latest events and activities through our social media presence.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
              {/* Instagram Post 1 */}
              <div className="flex justify-center">
                <div className="w-full h-[400px] sm:h-[500px] max-w-[320px] overflow-hidden rounded-lg shadow-lg border border-accent/20 bg-card">
                  <iframe
                    src="https://www.instagram.com/p/DMfjGrrypkV/embed"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    allowTransparency={true}
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>
              
              {/* Instagram Post 2 */}
              <div className="flex justify-center">
                <div className="w-full h-[400px] sm:h-[500px] max-w-[320px] overflow-hidden rounded-lg shadow-lg border border-accent/20 bg-card">
                  <iframe
                    src="https://www.instagram.com/p/DNZqTn8yCT5/embed"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    allowTransparency={true}
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>
              
              {/* Instagram Post 3 */}
              <div className="flex justify-center">
                <div className="w-full h-[400px] sm:h-[500px] max-w-[320px] overflow-hidden rounded-lg shadow-lg border border-accent/20 bg-card">
                  <iframe
                    src="https://www.instagram.com/p/DNI73AQyEar/embed"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    allowTransparency={true}
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>
            </div>
            
            {/* Second row of Instagram posts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto mt-6 sm:mt-8">
              {/* Instagram Reel 1 */}
              <div className="flex justify-center">
                <div className="w-full h-[400px] sm:h-[500px] max-w-[320px] overflow-hidden rounded-lg shadow-lg border border-accent/20 bg-card">
                  <iframe
                    src="https://www.instagram.com/reel/DNX8C5utny-/embed"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    allowTransparency={true}
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>
              
              {/* Instagram Reel 2 */}
              <div className="flex justify-center">
                <div className="w-full h-[400px] sm:h-[500px] max-w-[320px] overflow-hidden rounded-lg shadow-lg border border-accent/20 bg-card">
                  <iframe
                    src="https://www.instagram.com/reel/DMAgz8MtnE8/embed"
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    scrolling="no"
                    allowTransparency={true}
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>
            </div>
            
            {/* Load Instagram Embed Script */}
            <InstagramScriptLoader />
          </div>
        </section>

        {/* Call to Action section has been removed */}
      </main>

      <Footer />
    </div>
  );
};

// Clean, responsive photo gallery styles
const galleryStyles = `
  .photo-gallery {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    grid-gap: 20px;
    grid-auto-rows: 220px;
    grid-auto-flow: dense;
    padding: 10px 5px;
    max-width: 1200px;
    margin: 0 auto;
  }
  
  .photo-item {
    position: relative;
    overflow: hidden;
    border-radius: 6px;
    box-shadow: 0 3px 8px rgba(0,0,0,0.12);
    transition: all 0.3s ease;
  }
  
  .photo-item:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 16px rgba(0,0,0,0.15);
  }
  
  .photo-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.6s ease;
  }
  
  /* Fix for group-main.jpg to show full image without cropping */
  .photo-item.large img[src*="group-main.jpg"] {
    object-fit: contain;
    background-color: #f9f9f9;
  }
  
  .photo-item:hover img {
    transform: scale(1.03);
  }
  
  /* Item sizing classes */
  .photo-item.wide {
    grid-column: span 2;
  }
  
  .photo-item.tall {
    grid-row: span 2;
  }
  
  .photo-item.large {
    grid-column: span 2;
    grid-row: span 2;
  }
  
  .photo-item.featured {
    grid-column: span 2;
  }
  
  /* Responsive adjustments */
  @media (max-width: 768px) {
    .photo-gallery {
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      grid-gap: 15px;
    }
  }
  
  @media (max-width: 576px) {
    .photo-gallery {
      grid-template-columns: repeat(2, 1fr);
      grid-gap: 10px;
    }
    
    .photo-item.wide,
    .photo-item.tall,
    .photo-item.large,
    .photo-item.featured {
      grid-column: span 1;
      grid-row: span 1;
    }
  }
`;

export default About;
