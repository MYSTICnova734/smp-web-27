import { ExternalLink, Heart, Star, Award, Phone, Mail, Building, Users, TrendingUp, HandHeart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Sponsors = () => {
  const sponsors = [
    {
      id: 1,
      name: "State Bank of India (SBI)",
      logo: "https://www.sbi.co.in/documents/16012/1289808/sbi_logo.png",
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
      logo: "https://www.unionbankofindia.co.in/English/Scripts/images/logo.png",
      description: "Leading public sector bank committed to social responsibility and community welfare.",
      contribution: "Financial Services Partner"
    },
    {
      id: 4,
      name: "Yes Bank",
      logo: "https://www.yesbank.in/assets/images/logo.svg",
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
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Decathlon_Logo.svg/200px-Decathlon_Logo.svg.png",
      description: "Sports retailer promoting fitness and outdoor activities for community wellness.",
      contribution: "Sports & Fitness Partner"
    },
    {
      id: 7,
      name: "Tork Motors",
      logo: "/placeholder.svg",
      description: "Electric vehicle manufacturer supporting sustainable transportation solutions.",
      contribution: "Sustainable Mobility Partner"
    },
    {
      id: 8,
      name: "Royal Brothers",
      logo: "/placeholder.svg",
      description: "Bike rental service supporting adventure and mobility for social causes.",
      contribution: "Transportation Partner"
    },
    {
      id: 9,
      name: "Bounce",
      logo: "/placeholder.svg",
      description: "Smart mobility platform providing innovative transportation solutions.",
      contribution: "Smart Mobility Partner"
    },
    {
      id: 10,
      name: "Celio",
      logo: "/placeholder.svg",
      description: "French fashion brand supporting style and elegance in community events.",
      contribution: "Fashion Partner"
    },
    {
      id: 11,
      name: "Peter England",
      logo: "/placeholder.svg",
      description: "Leading menswear brand supporting professional and formal attire needs.",
      contribution: "Apparel Partner"
    },
    {
      id: 12,
      name: "Cornitos",
      logo: "/placeholder.svg",
      description: "Premium snack brand supporting healthy eating and community gatherings.",
      contribution: "Food Partner"
    },
    {
      id: 13,
      name: "Soulfull",
      logo: "/placeholder.svg",
      description: "Healthy snack brand promoting wellness and nutrition in communities.",
      contribution: "Nutrition Partner"
    },
    {
      id: 14,
      name: "Unibic",
      logo: "/placeholder.svg",
      description: "Premium cookie brand supporting sweet moments in community celebrations.",
      contribution: "Confectionery Partner"
    },
    {
      id: 15,
      name: "Fever 104 FM",
      logo: "/placeholder.svg",
      description: "Popular radio station promoting awareness and entertainment for social causes.",
      contribution: "Media Partner"
    },
    {
      id: 16,
      name: "ELV Projects",
      logo: "/placeholder.svg",
      description: "Project management company supporting infrastructure and development initiatives.",
      contribution: "Infrastructure Partner"
    },
    {
      id: 17,
      name: "Excel Care Hospital",
      logo: "/placeholder.svg",
      description: "Healthcare provider supporting medical assistance and community health programs.",
      contribution: "Healthcare Partner"
    },
    {
      id: 18,
      name: "AV Multispeciality Hospital",
      logo: "/placeholder.svg",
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
      logo: "/placeholder.svg",
      description: "Adventure and outdoor activity organizer supporting active lifestyle initiatives.",
      contribution: "Adventure Partner"
    }
  ];

  const contacts = [
    {
      name: "Ankith Khaitan",
      phone: "+91 97431 14642",
      role: "Sponsorship Coordinator"
    },
    {
      name: "Rajat Hariprakash",
      phone: "+91 88842 00028",
      role: "Partnership Manager"
    },
    {
      name: "Rohan",
      phone: "+91 63607 38746",
      role: "Business Development"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background via-accent/5 to-primary/5 py-20 text-center">
          <div className="container mx-auto px-4">
            <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-6">
              Our Partners
            </div>
            <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6">
              Our <span className="text-orange-500">Sponsors</span> & <span className="text-green-600">Partners</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
              We are grateful to our sponsors and partners who share our vision of supporting martyr families and making a meaningful impact in their lives.
            </p>
            
            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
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
                  <span className="text-3xl font-bold text-foreground">₹1.2Cr+</span>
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
                  <span className="text-3xl font-bold text-foreground">500+</span>
                </div>
                <p className="text-sm text-muted-foreground">Families Benefited</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sponsors Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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

        {/* Contact Section */}
        <section className="py-16 bg-accent/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-playfair font-bold text-foreground mb-4">
                Get in Touch
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Interested in becoming a sponsor? Contact our team to discuss partnership opportunities.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {contacts.map((contact, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-1">{contact.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{contact.role}</p>
                    <a 
                      href={`tel:${contact.phone}`}
                      className="text-primary hover:text-primary/80 transition-colors font-medium"
                    >
                      {contact.phone}
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-playfair font-bold text-foreground mb-4">
              Become a Sponsor
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Partner with us to make a meaningful impact in supporting the families of our brave martyrs who sacrificed everything for our nation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:+919743114642" 
                className="bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90 transition-colors font-medium inline-flex items-center justify-center gap-2"
              >
                <Phone className="h-4 w-4" />
                Contact Us
              </a>
              <a 
                href="#sponsors" 
                className="border border-primary text-primary px-6 py-3 rounded-md hover:bg-primary hover:text-primary-foreground transition-colors font-medium"
              >
                View Sponsors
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