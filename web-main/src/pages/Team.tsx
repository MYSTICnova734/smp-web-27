import { Mail, Phone, LinkedinIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      role: "Founder & President",
      bio: "Dedicated to preserving Indian cultural values and promoting national unity through community initiatives.",
      email: "rajesh.kumar@samarpana.org",
      phone: "+91 98765 43210",
      image: "/placeholder.svg",
      initials: "RK"
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "Vice President",
      bio: "Passionate about organizing cultural events and fostering community engagement across diverse groups.",
      email: "priya.sharma@samarpana.org",
      phone: "+91 98765 43211",
      image: "/placeholder.svg",
      initials: "PS"
    },
    {
      id: 3,
      name: "Amit Patel",
      role: "Secretary",
      bio: "Expert in logistics and coordination, ensuring smooth execution of all organizational activities.",
      email: "amit.patel@samarpana.org",
      phone: "+91 98765 43212",
      image: "/placeholder.svg",
      initials: "AP"
    },
    {
      id: 4,
      name: "Meera Reddy",
      role: "Cultural Director",
      bio: "Renowned artist and cultural enthusiast dedicated to promoting traditional Indian arts and heritage.",
      email: "meera.reddy@samarpana.org",
      phone: "+91 98765 43213",
      image: "/placeholder.svg",
      initials: "MR"
    },
    {
      id: 5,
      name: "Vikram Singh",
      role: "Youth Coordinator",
      bio: "Inspiring young minds to connect with their roots while embracing modern values and principles.",
      email: "vikram.singh@samarpana.org",
      phone: "+91 98765 43214",
      image: "/placeholder.svg",
      initials: "VS"
    },
    {
      id: 6,
      name: "Sunita Joshi",
      role: "Community Outreach",
      bio: "Building bridges between communities and promoting harmony through various social initiatives.",
      email: "sunita.joshi@samarpana.org",
      phone: "+91 98765 43215",
      image: "/placeholder.svg",
      initials: "SJ"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background via-accent/5 to-primary/5 py-20 text-center">
          <div className="container mx-auto px-4">
            <div className="inline-flex items-center px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-6">
              Meet Our Team
            </div>
            <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6">
              Our <span className="text-secondary">Team</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Dedicated students and volunteers working together to honor our martyrs and support their families with passion and commitment.
            </p>
          </div>
        </section>
        {/* Hero Section */}
        <section className="bg-gradient-patriotic py-16 text-center">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold text-primary-foreground mb-4">
              Our Team
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Meet the dedicated individuals working tirelessly to preserve and promote our cultural heritage
            </p>
          </div>
        </section>

        {/* Team Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member) => (
                <Card key={member.id} className="group hover:shadow-lg transition-all duration-300 text-center">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center">
                      <Avatar className="w-24 h-24 mb-4 group-hover:scale-105 transition-transform duration-300">
                        <AvatarImage src={member.image} alt={member.name} />
                        <AvatarFallback className="text-lg font-semibold bg-primary text-primary-foreground">
                          {member.initials}
                        </AvatarFallback>
                      </Avatar>
                      
                      <h3 className="text-xl font-semibold text-foreground mb-1">
                        {member.name}
                      </h3>
                      
                      <p className="text-primary font-medium mb-3">
                        {member.role}
                      </p>
                      
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                        {member.bio}
                      </p>
                      
                      <div className="flex flex-col gap-2 w-full">
                        <a 
                          href={`mailto:${member.email}`} 
                          className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Mail className="h-4 w-4" />
                          {member.email}
                        </a>
                        <a 
                          href={`tel:${member.phone}`} 
                          className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Phone className="h-4 w-4" />
                          {member.phone}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-accent/20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-playfair font-bold text-foreground mb-4">
              Join Our Mission
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              We're always looking for passionate individuals who share our vision of preserving and promoting Indian culture and values.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#contact" 
                className="bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90 transition-colors font-medium"
              >
                Contact Us
              </a>
              <a 
                href="#about" 
                className="border border-primary text-primary px-6 py-3 rounded-md hover:bg-primary hover:text-primary-foreground transition-colors font-medium"
              >
                Learn About Our Work
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Team;