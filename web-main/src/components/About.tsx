import { Shield, Users, Target, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Honor",
      description: "We honor the sacrifice of our brave martyrs and their families",
    },
    {
      icon: Heart,
      title: "Compassion",
      description: "We provide support with empathy and understanding",
    },
    {
      icon: Users,
      title: "Unity",
      description: "We bring communities together for a common cause",
    },
    {
      icon: Target,
      title: "Impact",
      description: "We create meaningful change in the lives of families",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-playfair font-bold text-foreground mb-4">
              About <span className="text-primary">Samarpana</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our mission is to bridge the gap between society and the families of our heroes, 
              ensuring they receive the support and recognition they deserve.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl font-playfair font-semibold text-foreground">
                Our Story
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Samarpana was born from a simple yet powerful idea: that the families of our martyrs 
                deserve ongoing support beyond their initial sacrifice. As students, we recognized 
                the need to create a sustainable platform that bridges the gap between society and 
                these brave families.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Through fundraising events, awareness campaigns, and direct support programs, 
                we ensure that the sacrifice of our heroes is never forgotten and their families 
                are never alone in their journey.
              </p>
            </div>
            
            {/* Social Media Reach */}
            <div className="bg-gradient-hero p-8 rounded-2xl border border-border">
              <h4 className="text-xl font-semibold text-foreground mb-6">Our Reach</h4>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">25K+</div>
                  <div className="text-sm text-muted-foreground">Instagram Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary mb-2">15K+</div>
                  <div className="text-sm text-muted-foreground">Facebook Reach</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">5K+</div>
                  <div className="text-sm text-muted-foreground">LinkedIn Network</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary mb-2">100+</div>
                  <div className="text-sm text-muted-foreground">Media Features</div>
                </div>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="border-border hover:shadow-card transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-2">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;