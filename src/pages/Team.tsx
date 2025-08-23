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
      domain: "Administration",
      oneLiner: "Dedicated to preserving Indian cultural values and promoting national unity.",
      image: "/placeholder.svg",
      initials: "RK"
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "Vice President",
      domain: "Event Management",
      oneLiner: "Passionate about organizing cultural events and fostering community engagement.",
      image: "/placeholder.svg",
      initials: "PS"
    },
    {
      id: 3,
      name: "Amit Patel",
      role: "Secretary",
      domain: "Logistics",
      oneLiner: "Expert in coordination, ensuring smooth execution of all organizational activities.",
      image: "/placeholder.svg",
      initials: "AP"
    },
    {
      id: 4,
      name: "Meera Reddy",
      role: "Cultural Director",
      domain: "Arts & Heritage",
      oneLiner: "Renowned artist dedicated to promoting traditional Indian arts and heritage.",
      image: "/placeholder.svg",
      initials: "MR"
    },
    {
      id: 5,
      name: "Vikram Singh",
      role: "Youth Coordinator",
      domain: "Youth Engagement",
      oneLiner: "Inspiring young minds to connect with their roots while embracing modern values.",
      image: "/placeholder.svg",
      initials: "VS"
    },
    {
      id: 6,
      name: "Sunita Joshi",
      role: "Community Outreach",
      domain: "Social Initiatives",
      oneLiner: "Building bridges between communities and promoting harmony through initiatives.",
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
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-justify">
              Dedicated students and volunteers working together to honor our martyrs and support their families with passion and commitment.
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
                      
                      <p className="text-primary font-medium mb-1">
                        {member.role}
                      </p>
                      
                      <p className="text-secondary text-sm font-medium mb-3">
                        {member.domain}
                      </p>
                      
                      <p className="text-muted-foreground text-sm mb-2 leading-relaxed text-center">
                        {member.oneLiner}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        
      </main>

      <Footer />
    </div>
  );
};

export default Team;