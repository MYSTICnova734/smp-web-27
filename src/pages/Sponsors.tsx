import { ExternalLink, Heart, Star, Award, Phone, Building, Users, TrendingUp, HandHeart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Sponsors = () => {
  const sponsors = [
    {
      id: 1,
      name: "State Bank of India (SBI)",
      logo: "/logos/sbi.jpg",
      description: "India's largest public sector bank supporting national initiatives and community development.",
      contribution: "Major Banking Partner"
    },
    {
      id: 2,
      name: "Audi India",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Audi-Logo_2016.svg/200px-Audi-Logo_2016.svg.png",
      description: "Premium automotive brand supporting excellence and innovation in community initiatives.",
      contribution: "Premium Mobility Partner"
    },
    {
      id: 3,
      name: "Union Bank of India",
      logo: "/logos/union-boi.png",
      description: "Leading public sector bank committed to social responsibility and community welfare.",
      contribution: "Financial Services Partner"
      ,
      year: 2025
    },
    {
      id: 4,
      name: "Yes Bank",
      logo: "/logos/yes-bank.png",
      description: "Progressive private sector bank supporting innovative social initiatives.",
      contribution: "Banking Services Partner"
    },
    {
      id: 5,
      name: "Starbucks India",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/200px-Starbucks_Corporation_Logo_2011.svg.png",
      description: "Global coffeehouse chain supporting community development and social causes.",
      contribution: "Hospitality Partner"
    },
    {
      id: 6,
      name: "Decathlon India",
      logo: "/logos/decathlon.png",
      description: "Sports retailer promoting fitness and outdoor activities for community wellness.",
      contribution: "Sports & Fitness Partner"
    },
    {
      id: 7,
      name: "Tork Motors",
      logo: "/logos/tork-motors.png",
      description: "Electric vehicle manufacturer supporting sustainable transportation solutions.",
      contribution: "Sustainable Mobility Partner"
    },
    {
      id: 8,
      name: "Royal Brothers",
      logo: "/logos/royal-brothers.jpeg",
      description: "Bike rental service supporting adventure and mobility for social causes.",
      contribution: "Transportation Partner"
    },
    {
      id: 9,
      name: "Bounce",
      logo: "/logos/bounce.png",
      description: "Smart mobility platform providing innovative transportation solutions.",
      contribution: "Smart Mobility Partner"
    },
    {
      id: 10,
      name: "Celio",
      logo: "/logos/celio.png",
      description: "French fashion brand supporting style and elegance in community events.",
      contribution: "Fashion Partner"
    },
    {
      id: 11,
      name: "Peter England",
      logo: "/logos/peter-england.png",
      description: "Leading menswear brand supporting professional and formal attire needs.",
      contribution: "Apparel Partner"
    },
    {
      id: 12,
      name: "Cornitos",
      logo: "/logos/Cornitos_Logo.jpg",
      description: "Premium snack brand supporting healthy eating and community gatherings.",
      contribution: "Food Partner"
    },
    {
      id: 13,
      name: "Soulfull",
      logo: "/logos/soulfull_logo.webp",
      description: "Healthy snack brand promoting wellness and nutrition in communities.",
      contribution: "Nutrition Partner"
    },
    {
      id: 14,
      name: "Unibic",
      logo: "/logos/unibic_logo.png",
      description: "Premium cookie brand supporting sweet moments in community celebrations.",
      contribution: "Confectionery Partner"
    },
    {
      id: 15,
      name: "Fever 104 FM",
      logo: "/logos/fever-fm.jpg",
      description: "Popular radio station promoting awareness and entertainment for social causes.",
      contribution: "Media Partner"
    },
    {
      id: 16,
      name: "ELV Projects",
      logo: "/logos/elv-projects.png",
      description: "Project management company supporting infrastructure and development initiatives.",
      contribution: "Infrastructure Partner"
    },
    {
      id: 17,
      name: "Excel Care Hospital",
      logo: "/logos/excelcare_logo.png",
      description: "Healthcare provider supporting medical assistance and community health programs.",
      contribution: "Healthcare Partner"
      ,
      year: 2025
    },
    {
      id: 18,
      name: "AV Multispeciality Hospital",
      logo: "/logos/av_logo.png",
      description: "Multispeciality hospital providing comprehensive healthcare support.",
      contribution: "Medical Partner"
    },
    {
      id: 19,
      name: "The Desi Tote",
      logo: "/placeholder.svg",
      description: "Indian handicraft brand promoting traditional art and cultural products.",
      contribution: "Cultural Partner"
    },
    {
      id: 20,
      name: "Track and Trail",
      logo: "/logos/track-and-trail.png",
      description: "Adventure and outdoor activity organizer supporting active lifestyle initiatives.",
      contribution: "Adventure Partner"
    }
    ,
    {
      id: 21,
      name: "IBM",
      logo: "/logos/ibm.png",
      description: "Technology partner supporting infrastructure and mentorship initiatives.",
      contribution: "Technology Partner",
      year: 2025
    },
    {
      id: 22,
      name: "TVS",
      logo: "/logos/tvs.jpg",
      description: "Automotive partner supporting mobility and event logistics. TVS sponsored free water for attendees at events.",
      contribution: "Mobility Partner",
      year: 2025
    }
  ];

  // Contacts moved to Contact page

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
    <main className="container mx-auto px-4 md:px-6 py-24">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background via-accent/5 to-primary/5 py-10 text-center">
          <div className="container mx-auto px-3">
            <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-6">
              Our Partners
            </div>
            <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6">
              Our <span className="text-orange-500">Sponsors</span> & <span className="text-green-600">Partners</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
              We are grateful to our sponsors and partners who share our vision of supporting martyr families and making a meaningful impact in their lives.
            </p>
            
            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="flex items-center justify-center mb-3">
                  <Building className="h-8 w-8 text-orange-500 mr-2" />
                  <span className="text-3xl font-bold text-foreground">20+</span>
                </div>
                <p className="text-sm text-muted-foreground">Corporate Partners</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-3">
                  <Heart className="h-8 w-8 text-green-600 mr-2" />
                  <span className="text-3xl font-bold text-foreground">₹54Lakhs+</span>
                </div>
                <p className="text-sm text-muted-foreground">Total Contributions</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-3">
                  <TrendingUp className="h-8 w-8 text-orange-500 mr-2" />
                  <span className="text-3xl font-bold text-foreground">25+</span>
                </div>
                <p className="text-sm text-muted-foreground">Active Partnerships</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-3">
                  <Users className="h-8 w-8 text-green-600 mr-2" />
                  <span className="text-3xl font-bold text-foreground">170+</span>
                </div>
                <p className="text-sm text-muted-foreground">Families Benefited</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sponsors'25 (dynamic from sponsors array) */}
        <section className="py-10">
          <div className="container mx-auto px-3 mb-8">
            <div className="text-center mb-6">
              <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4">
                Sponsors'25
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Welcome our sponsors for 2025 — proud partners supporting this year's events.
              </p>
            </div>

            <div className="space-y-4 max-w-4xl mx-auto">
              {sponsors.filter(s => s.year === 2025).map((sponsor) => (
                <Card key={`s25-${sponsor.id}`} className="group hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-black/60 to-black/40 border border-accent/10 text-foreground">
                  <CardContent>
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-accent/10 rounded-lg flex items-center justify-center overflow-hidden p-2">
                        {sponsor.logo !== "/placeholder.svg" ? (
                          <img src={sponsor.logo} alt={`${sponsor.name} logo`} className="max-w-full max-h-full object-contain" />
                        ) : (
                          <span className="text-lg font-bold text-primary">{sponsor.name.charAt(0)}</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold">{sponsor.name}</h3>
                        <p className="text-sm text-primary font-medium">{sponsor.contribution}</p>
                        <p className="text-sm text-muted-foreground mt-2">{sponsor.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Past Sponsors */}
        <section className="py-10">
          <div className="container mx-auto px-3">
            <div className="text-center mb-6">
              <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4">
                Our Past <span className="text-primary">Sponsors</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We are grateful for the continued support of our esteemed sponsors who have helped make our mission possible.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sponsors.map((sponsor) => (
                <Card key={sponsor.id} className="group hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center overflow-hidden">
                        {sponsor.logo !== "/placeholder.svg" ? (
                          <img 
                            src={sponsor.logo} 
                            alt={`${sponsor.name} logo`}
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <span className="text-lg font-bold text-primary">
                            {sponsor.name.charAt(0)}
                          </span>
                        )}
                      </div>
                      <div>
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {sponsor.name}
                        </CardTitle>
                        <p className="text-sm text-primary font-medium">{sponsor.contribution}</p>
                      </div>
                    </div>
                    <CardDescription className="text-muted-foreground">
                      {sponsor.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action - Link to Join Us */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-playfair font-bold text-foreground mb-4">
              Want to Become a Sponsor?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Partner with us to make a meaningful impact in supporting the families of our brave martyrs who sacrificed everything for our nation.
            </p>
            <div className="flex justify-center">
              <a 
                href="/joinus" 
                className="bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90 transition-colors font-medium inline-flex items-center justify-center gap-2"
              >
                <Star className="h-4 w-4" />
                Learn How to Join Us
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Sponsors;