import { ExternalLink, Heart, Star, Award } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Sponsors = () => {
  const sponsors = [
    {
      id: 1,
      name: "Heritage Bank of India",
      tier: "Platinum",
      logo: "/placeholder.svg",
      description: "Supporting cultural preservation and community development initiatives across India.",
      website: "https://heritagebank.in",
      contribution: "Major Event Sponsor",
      since: "2020"
    },
    {
      id: 2,
      name: "Bharatiya Industries Ltd.",
      tier: "Gold",
      logo: "/placeholder.svg",
      description: "Committed to promoting traditional Indian arts and crafts through sustainable business practices.",
      website: "https://bharatiyaindustries.com",
      contribution: "Cultural Programs Sponsor",
      since: "2021"
    },
    {
      id: 3,
      name: "Unity Foundation",
      tier: "Gold",
      logo: "/placeholder.svg",
      description: "A non-profit organization dedicated to fostering harmony and understanding among diverse communities.",
      website: "https://unityfoundation.org",
      contribution: "Community Outreach Sponsor",
      since: "2019"
    },
    {
      id: 4,
      name: "Swadeshi Textiles",
      tier: "Silver",
      logo: "/placeholder.svg",
      description: "Promoting traditional Indian textiles and supporting local artisans across the country.",
      website: "https://swadeshitextiles.in",
      contribution: "Event Merchandise Sponsor",
      since: "2022"
    },
    {
      id: 5,
      name: "Vidya Education Trust",
      tier: "Silver",
      logo: "/placeholder.svg",
      description: "Empowering youth through quality education and cultural awareness programs.",
      website: "https://vidyaeducation.org",
      contribution: "Youth Programs Sponsor",
      since: "2021"
    },
    {
      id: 6,
      name: "Sanskriti Foods",
      tier: "Bronze",
      logo: "/placeholder.svg",
      description: "Authentic Indian cuisine supporting community events and cultural celebrations.",
      website: "https://sanskritifoods.com",
      contribution: "Catering Sponsor",
      since: "2023"
    }
  ];

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case "Platinum":
        return <Award className="h-5 w-5 text-primary" />;
      case "Gold":
        return <Star className="h-5 w-5 text-yellow-500" />;
      case "Silver":
        return <Star className="h-5 w-5 text-gray-400" />;
      default:
        return <Heart className="h-5 w-5 text-orange-500" />;
    }
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Platinum":
        return "default";
      case "Gold":
        return "secondary";
      case "Silver":
        return "outline";
      default:
        return "destructive";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-patriotic py-16 text-center">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold text-primary-foreground mb-4">
              Our Sponsors
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Grateful to our valued partners who share our vision of preserving and promoting Indian heritage
            </p>
          </div>
        </section>

        {/* Sponsors Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sponsors.map((sponsor) => (
                <Card key={sponsor.id} className="group hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant={getTierColor(sponsor.tier)} className="flex items-center gap-1">
                        {getTierIcon(sponsor.tier)}
                        {sponsor.tier}
                      </Badge>
                      <span className="text-sm text-muted-foreground">Since {sponsor.since}</span>
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                        <span className="text-lg font-bold text-primary">
                          {sponsor.name.charAt(0)}
                        </span>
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
                  <CardContent>
                    <a
                      href={sponsor.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-medium"
                    >
                      Visit Website
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Sponsorship Tiers */}
        <section className="py-16 bg-accent/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-playfair font-bold text-foreground mb-4">
                Partnership Opportunities
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Join us in our mission to preserve and promote Indian culture. Various sponsorship levels available.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="text-center">
                <CardContent className="p-6">
                  <Award className="h-8 w-8 mx-auto mb-3 text-primary" />
                  <h3 className="font-semibold mb-2">Platinum</h3>
                  <p className="text-sm text-muted-foreground">₹5,00,000+</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-6">
                  <Star className="h-8 w-8 mx-auto mb-3 text-yellow-500" />
                  <h3 className="font-semibold mb-2">Gold</h3>
                  <p className="text-sm text-muted-foreground">₹2,00,000+</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-6">
                  <Star className="h-8 w-8 mx-auto mb-3 text-gray-400" />
                  <h3 className="font-semibold mb-2">Silver</h3>
                  <p className="text-sm text-muted-foreground">₹1,00,000+</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="p-6">
                  <Heart className="h-8 w-8 mx-auto mb-3 text-orange-500" />
                  <h3 className="font-semibold mb-2">Bronze</h3>
                  <p className="text-sm text-muted-foreground">₹50,000+</p>
                </CardContent>
              </Card>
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
              Partner with us to make a meaningful impact in preserving Indian culture and values for future generations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#contact" 
                className="bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90 transition-colors font-medium"
              >
                Become a Sponsor
              </a>
              <a 
                href="#about" 
                className="border border-primary text-primary px-6 py-3 rounded-md hover:bg-primary hover:text-primary-foreground transition-colors font-medium"
              >
                Learn More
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