import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Target, Award } from "lucide-react";
import InstagramScriptLoader from "@/components/InstagramScriptLoader";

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
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background via-accent/5 to-primary/5 py-20 text-center">
          <div className="container mx-auto px-4">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              Our Story
            </div>
            <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6">
              About <span className="text-primary">Samarpana</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-justify px-4">
              A student-led initiative dedicated to honouring our martyrs and supporting their families through meaningful action and community engagement.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
              <div>
                <h2 className="text-3xl font-playfair font-bold text-foreground mb-6">
                  Our Mission
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed text-justify">
                  Samarpana is a student initiative that aims to raise awareness in our society about the costs of freedom and to show our appreciation to those who put their lives on the line so that we can live in peace.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed text-justify">
                  It is our duty as the next generation to express our appreciation for the sacrifices and hardships made by those who have given their lives for the country. Every year, we commemorate them by holding a variety of fundraising activities with the goal of bringing joy to, and honouring, the lives of the martyrs' families.
                </p>
                <p className="text-muted-foreground leading-relaxed text-justify">
                  Through fundraising events, awareness campaigns, and direct assistance programs, we work tirelessly to ensure that the families of our brave heroes receive the support they need and the recognition they deserve.
                </p>
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg">
                <img 
                  src="/smp_imgs/family2.jpg" 
                  alt="Supporting Martyr Families" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            {/* Our Impact Section (Moved Below) */}
            <div className="bg-accent/20 rounded-lg p-8">
              <h3 className="text-2xl font-semibold mb-4">Our Impact</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">4000+</div>
                  <div className="text-sm text-muted-foreground">Jawans Participation</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary">21%</div>
                  <div className="text-sm text-muted-foreground">Women Participation</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">1.5 Lakh+</div>
                  <div className="text-sm text-muted-foreground">Social Media Reach</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary">170+</div>
                  <div className="text-sm text-muted-foreground">Families Helped</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">₹54 Lakhs+</div>
                  <div className="text-sm text-muted-foreground">Funds Raised</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary">3000+</div>
                  <div className="text-sm text-muted-foreground">Footfall Every Run</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-accent/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-playfair font-bold text-foreground mb-4">
                Our Values
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-center px-6">
                These core principles guide everything we do and shape our approach to supporting martyr families.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-center mb-4">
                      {value.icon}
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground text-justify">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-playfair font-bold text-foreground mb-4">
                Our Journey
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Moments that define our mission and showcase the impact we've made together.
              </p>
            </div>
            
            {/* Image and video collage */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {/* Featured image 1 - spans 2 columns */}
              <div className="md:col-span-2 h-64 overflow-hidden rounded-lg shadow-md transition-transform hover:scale-[1.02]">
                <img 
                  src="/smp_imgs/group-main.jpg" 
                  alt="Samarpana Group" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Regular image */}
              <div className="h-64 overflow-hidden rounded-lg shadow-md transition-transform hover:scale-[1.02]">
                <img 
                  src="/smp_imgs/garba-view.png" 
                  alt="Garba Event" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Regular image */}
              <div className="h-64 overflow-hidden rounded-lg shadow-md transition-transform hover:scale-[1.02]">
                <img 
                  src="/smp_imgs/law-students-2.jpg" 
                  alt="Law Students" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Video 1 */}
              <div className="h-64 overflow-hidden rounded-lg shadow-md">
                <video 
                  controls
                  className="w-full h-full object-cover"
                >
                  <source src="/smp_imgs/IMG_1391.MOV" type="video/quicktime" />
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Regular image */}
              <div className="h-64 overflow-hidden rounded-lg shadow-md transition-transform hover:scale-[1.02]">
                <img 
                  src="/smp_imgs/flower-felicite.jpg" 
                  alt="Flower Felicitation" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Featured image 2 - spans 2 columns */}
              <div className="md:col-span-2 h-64 overflow-hidden rounded-lg shadow-md transition-transform hover:scale-[1.02]">
                <img 
                  src="/smp_imgs/garba-dj.png" 
                  alt="Garba DJ Night" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Video 2 */}
              <div className="h-64 overflow-hidden rounded-lg shadow-md">
                <video 
                  controls
                  className="w-full h-full object-cover"
                >
                  <source src="/smp_imgs/IMG_1392.MOV" type="video/quicktime" />
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Regular image */}
              <div className="h-64 overflow-hidden rounded-lg shadow-md transition-transform hover:scale-[1.02]">
                <img 
                  src="/smp_imgs/vk-sir-speaking.jpg" 
                  alt="VK Sir Speaking" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Regular image */}
              <div className="h-64 overflow-hidden rounded-lg shadow-md transition-transform hover:scale-[1.02]">
                <img 
                  src="/smp_imgs/consult-health.jpg" 
                  alt="Health Consultation" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Regular image */}
              <div className="h-64 overflow-hidden rounded-lg shadow-md transition-transform hover:scale-[1.02]">
                <img 
                  src="/smp_imgs/family1.jpg" 
                  alt="Family Support" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Featured Instagram Posts Section */}
        <section className="py-16 bg-accent/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-playfair font-bold text-foreground mb-4">
                Featured Posts
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Stay connected with our latest events and activities through our social media presence.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {/* Instagram Post 1 */}
              <div className="flex justify-center">
                <div className="w-full h-[500px] max-w-[320px] overflow-hidden rounded-lg shadow-lg border border-accent/20 bg-card">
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
                <div className="w-full h-[500px] max-w-[320px] overflow-hidden rounded-lg shadow-lg border border-accent/20 bg-card">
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
                <div className="w-full h-[500px] max-w-[320px] overflow-hidden rounded-lg shadow-lg border border-accent/20 bg-card">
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-8">
              {/* Instagram Reel 1 */}
              <div className="flex justify-center">
                <div className="w-full h-[500px] max-w-[320px] overflow-hidden rounded-lg shadow-lg border border-accent/20 bg-card">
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
                <div className="w-full h-[500px] max-w-[320px] overflow-hidden rounded-lg shadow-lg border border-accent/20 bg-card">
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

export default About;
