import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Users, Target, Award } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Compassion",
      description: "We approach every family with empathy and understanding, honoring their sacrifice."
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
      title: "Honor",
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
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A student-led initiative dedicated to honoring our martyrs and supporting their families through meaningful action and community engagement.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-playfair font-bold text-foreground mb-6">
                  Our Mission
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Samarpana is a PES University student initiative that aims to raise awareness in our society about the costs of freedom and to show our appreciation to those who put their lives on the line so that we can live in peace.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  It is our duty as the next generation to express our appreciation for the sacrifices and hardships made by those who have given their lives for the country. Every year, we commemorate them by holding a variety of fundraising activities with the goal of bringing joy to, and honouring, the lives of the martyrs' families.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Through fundraising events, awareness campaigns, and direct assistance programs, we work tirelessly to ensure that the families of our brave heroes receive the support they need and the recognition they deserve.
                </p>
              </div>
              <div className="bg-accent/20 rounded-lg p-8">
                <h3 className="text-2xl font-semibold mb-4">Our Impact</h3>
                <div className="grid grid-cols-2 gap-4">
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
                    <div className="text-sm text-muted-foreground">Football Every Run</div>
                  </div>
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
              <p className="text-muted-foreground max-w-2xl mx-auto">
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
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Placeholder Section */}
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
            
            {/* Placeholder for images and videos in collage format */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }, (_, i) => (
                <div 
                  key={i} 
                  className={`bg-accent/20 rounded-lg flex items-center justify-center text-muted-foreground ${
                    i === 0 || i === 3 ? 'md:col-span-2 h-48' : 'h-32'
                  }`}
                >
                  <span className="text-sm">Image/Video {i + 1}</span>
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-muted-foreground mt-6">
              Gallery content will be added here in collage format
            </p>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-patriotic">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-playfair font-bold text-primary-foreground mb-4">
              Join Our Mission
            </h2>
            <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Be part of something bigger. Help us continue supporting the families of our brave martyrs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="bg-primary-foreground text-primary px-6 py-3 rounded-md hover:bg-primary-foreground/90 transition-colors font-medium"
              >
                Get Involved
              </a>
              <a 
                href="/sponsors" 
                className="border border-primary-foreground text-primary-foreground px-6 py-3 rounded-md hover:bg-primary-foreground hover:text-primary transition-colors font-medium"
              >
                Become a Sponsor
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
