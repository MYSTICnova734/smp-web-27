import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Team = () => {
  const teamMembers = [
    { id: 1, name: "Ankith Khaitan", role: "Samarpana Head", image: "/public/team/ankith-copy.jpg" },
    { id: 2, name: "Rajat", role: "Samarpana Head", image: "/public/team/rajat-copy.jpg" },
    { id: 3, name: "Banu", role: "PR & Campaigning Head", image: "/public/team/banu.jpg" },
    { id: 4, name: "Kalyan", role: "PR & Campaigning Head", image: "/public/team/kalyan.jpg" },
    { id: 5, name: "Senajit", role: "PR & Campaigning Head", image: "/public/team/senajit.jpg" },
    { id: 6, name: "Rohan", role: "Sponsorship Head", image: "/public/team/rohan.jpg" },
    { id: 7, name: "Architha H", role: "Sponsorship Head", image: "/public/team/architha.jpg" },
    { id: 8, name: "Lohith J", role: "Stage & Infra Head", image: "/public/team/lohith.jpg" },
    { id: 9, name: "Likhith Shetty", role: "Stage & Infra Head", image: "/public/team/likhith.jpg" },
    { id: 10, name: "Nilaya", role: "Creatives Head", image: "/public/team/nilaya.jpg" },
    { id: 11, name: "Neha", role: "Creatives Head", image: "/public/team/neha.jpg" },
    { id: 12, name: "Sanketh", role: "Operations Head", image: "/public/team/sanketh-copy.jpg" },
    { id: 13, name: "Taha", role: "Operations Head", image: "/public/team/taha-copy.jpg" },
    { id: 14, name: "Thanmai", role: "Design Head", image: "/public/team/thanmai.jpg" },
    { id: 15, name: "Nihaarika", role: "Design Head", image: "/public/team/nihaarika.jpg" },
    { id: 16, name: "Ryan", role: "Design Head", image: "/public/team/ryan.jpg" },
    { id: 17, name: "Shailja", role: "Technical Head", image: "/public/team/shailja-copy.jpg" },
    { id: 18, name: "Lekhyasree M", role: "Technical Head", image: "/public/team/lekhya.jpg" },
    { id: 19, name: "Shambhavi", role: "EVM Head", image: "/public/team/shambhavi.jpg" },
    { id: 20, name: "Shrest", role: "EVM Head", image: "/public/team/shrest.jpg" },
    { id: 21, name: "Aditi", role: "EVM Head", image: "/public/team/aditi.jpg" },
    { id: 22, name: "Shreya", role: "Media Head", image: "/public/team/shreya.jpg" },
    { id: 23, name: "Nishit", role: "Army Permissions Head", image: "/public/team/nishit.jpg" },
    { id: 24, name: "Praneel", role: "Army Permissions Head", image: "/public/team/praneel.jpg" },
    { id: 25, name: "Lakshya Mehta", role: "DISCO Head", image: "/public/team/lakshya.jpg" },
    { id: 26, name: "Dhanyatha", role: "DISCO Head", image: "/public/team/dhanyatha.jpg" },
    { id: 27, name: "Srikalyanraam", role: "DISCO Head", image: "/public/team/srikalyanraam.jpg" },
    { id: 28, name: "Yash", role: "Legal Aid Head", image: "/public/team/yash.jpg" },
    { id: 29, name: "Abbas", role: "Logistics Head", image: "/public/team/abbas.jpg" },
    { id: 30, name: "Sanjit", role: "Logistics Head", image: "/public/team/sanjit.jpg" },
    { id: 31, name: "Sushma", role: "Logistics Head", image: "/public/team/sushma.jpg" },
    { id: 32, name: "Vamsi", role: "Hospitality Head", image: "/public/team/vamsi-copy.jpg" },
    { id: 33, name: "Samhita", role: "Hospitality Head", image: "/public/team/samhita.jpg" },
    { id: 34, name: "Yashas", role: "Hospitality Head", image: "/public/team/yashas.jpg" },
    { id: 35, name: "Arya", role: "Mentor", image: "/public/team/arya.jpg" },
    { id: 36, name: "Prithviraj", role: "Mentor", image: "/public/team/prithvi.jpg" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background via-accent/5 to-primary/5 py-10 text-center">
          <div className="container mx-auto px-3">
            <div className="inline-flex items-center px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-6">
              Meet Our Team
            </div>
            <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6">
              Our <span className="text-secondary">Team</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-center">
              Dedicated students and volunteers working together to honour our martyrs and support their families with passion and commitment.
            </p>
          </div>
        </section>

        {/* Team Grid */}
        <section className="py-10">
          <div className="container mx-auto px-3">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers.map((member) => (
                <Card key={member.id} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
                  <div className="relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* hover overlay with details */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 pointer-events-none" />

                    <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-full text-white">
                        <h3 className="text-lg font-semibold">{member.name}</h3>
                        <p className="text-sm opacity-90">{member.role}</p>
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <div className="text-center">
                      <h4 className="text-lg font-semibold text-foreground">{member.name}</h4>
                      <p className="text-sm text-secondary">{member.role}</p>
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