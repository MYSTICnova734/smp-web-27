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
                Samarpana is a PES University student initiative that aims to raise awareness in
                our society about the costs of freedom and to show our appreciation to those who
                put their lives on the line so that we can live in peace.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                It is our duty as the next generation to express our appreciation for the sacrifices and hardships 
                made by those who have given their lives for the country. Every year, we commemorate them
                by holding a variety of fundraising activities with the goal of bringing joy to, and honouring, 
                the lives of the martyrs' families.
              </p>
            </div>
            
            {/* Social Media Reach */}
            <div className="bg-gradient-hero p-8 rounded-2xl border border-border">
              <h4 className="text-xl font-semibold text-foreground mb-6">Our Reach</h4>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">4000+</div>
                  <div className="text-sm text-muted-foreground">Jawans Participation</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary mb-2">1.5 Lakh+</div>
                  <div className="text-sm text-muted-foreground">Social Media Reach</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">170+</div>
                  <div className="text-sm text-muted-foreground">Families Helped</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-secondary mb-2">₹54Lakhs+</div>
                  <div className="text-sm text-muted-foreground">Total Money Donated</div>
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