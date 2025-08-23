import { Card, CardContent } from "@/components/ui/card";

const About = () => {

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-playfair font-bold text-foreground mb-4">
              About <span className="text-primary">Samarpana</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-justify">
              Our mission is to bridge the gap between society and the families of our heroes, 
              ensuring they receive the support and recognition they deserve.
            </p>
          </div>

          {/* Main Content */}
          <div className="max-w-3xl mx-auto mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl font-playfair font-semibold text-foreground text-center">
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
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;