import { Star, Phone, Mail, Copy, Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useState } from "react";
import { toast } from "@/components/ui/use-toast";

// Add this type definition
type ContactInfo = {
  name: string;
  role: string;
  phone: string;
  email: string;
};

const JoinUs = () => {
  // Add state for copy button
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Contact information array
  const contacts: ContactInfo[] = [
    {
      name: "Rahul Kumar",
      role: "Sponsorship Head",
      phone: "+91 98765 43210",
      email: "sponsorship@samarpana.co.in"
    },
    {
      name: "Priya Singh",
      role: "Co-Sponsorship Head",
      phone: "+91 98765 43211",
      email: "cosponsor@samarpana.co.in"
    },
    {
      name: "Aditya Sharma",
      role: "Marketing Lead",
      phone: "+91 98765 43212",
      email: "marketing@samarpana.co.in"
    },
    {
      name: "Neha Patel",
      role: "Event Coordinator",
      phone: "+91 98765 43213",
      email: "events@samarpana.co.in"
    }
  ];

  // Function to handle copying
  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(`${type}-${text}`);
    toast({
      title: "Copied!",
      description: `${text} has been copied to clipboard`,
    });
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background via-accent/5 to-primary/5 py-10 text-center">
          <div className="container mx-auto px-3">
            <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-6">
              Join Us
            </div>
            <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6">
              Become a <span className="text-orange-500">Sponsor</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
              Partner with us to make a meaningful impact in supporting the families of our brave martyrs who sacrificed everything for our nation.
            </p>
          </div>
        </section>

        {/* Sponsorship Tiers */}
        <section className="py-10 bg-accent/5">
          <div className="container mx-auto px-3">
            <div className="text-center mb-6">
              <h2 className="text-3xl md:text-4xl font-playfair font-bold mb-4">
                Sponsorship <span className="text-primary">Opportunities</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Join us in making a difference. Choose the sponsorship tier that best aligns with your organization's goals.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 max-w-5xl mx-auto">
              {/* Title Sponsors */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-200"></div>
                <Card className="relative bg-orange-500 h-full border-2 border-white">
                  <CardHeader className="p-6">
                    <CardTitle className="text-2xl font-playfair mb-6 text-white">Title Sponsors</CardTitle>
                    <CardDescription className="text-white/90 space-y-4">
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-white mt-1 flex-shrink-0" />
                        <span>Platinum Sponsor benefits + Announcements on, before, and after all events (20+ events)</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-white mt-1 flex-shrink-0" />
                        <span>Company choice of branding items like balloon arches, etc around campus</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-white mt-1 flex-shrink-0" />
                        <span>Print media presence</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-white mt-1 flex-shrink-0" />
                        <span>Logo and name prominently displayed on jerseys, alongside the Samarpana logo on all merchandise</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-white mt-1 flex-shrink-0" />
                        <span>Company name on all forms of digital and offline marketing and campaigning</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-white mt-1 flex-shrink-0" />
                        <span>Any 5 free marathon tickets</span>
                      </p>
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>

              {/* Platinum Sponsors */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-200"></div>
                <Card className="relative bg-white border-2 border-orange-500 h-full">
                  <CardHeader className="p-6">
                    <CardTitle className="text-2xl font-playfair mb-6 text-orange-600">Platinum Sponsors</CardTitle>
                    <CardDescription className="text-gray-600 space-y-4">
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0" />
                        <span>Gold Sponsor benefits + Announcements during flash mobs, marketing and campaigning events</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0" />
                        <span>Announcements during selected events, the felicitation, and the marathon</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0" />
                        <span>Company name on jerseys and other merchandise</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0" />
                        <span>Logo on tickets issued and event certificates</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0" />
                        <span>Logo placed on standee at campus entrance</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0" />
                        <span>Any 3 free marathon tickets</span>
                      </p>
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>

              {/* Gold Sponsors */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-200"></div>
                <Card className="relative bg-orange-500 h-full border-2 border-white">
                  <CardHeader className="p-6">
                    <CardTitle className="text-2xl font-playfair mb-6 text-white">Gold Sponsors</CardTitle>
                    <CardDescription className="text-white/90 space-y-4">
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-white mt-1 flex-shrink-0" />
                        <span>Silver sponsor benefits + Standee on main stage and other locations</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-white mt-1 flex-shrink-0" />
                        <span>Conduct customized promotional events in the student Lounge Stall space in a high-crowd area</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-white mt-1 flex-shrink-0" />
                        <span>Logo on event certificates</span>
                      </p>
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>

              {/* Silver Sponsors */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-lg blur opacity-25 group-hover:opacity-75 transition duration-200"></div>
                <Card className="relative bg-white border-2 border-orange-500 h-full">
                  <CardHeader className="p-6">
                    <CardTitle className="text-2xl font-playfair mb-6 text-orange-600">Silver Sponsors</CardTitle>
                    <CardDescription className="text-gray-600 space-y-4">
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0" />
                        <span>All sponsorship benefits PLUS standees in high-crowd areas</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0" />
                        <span>Logos on all event-related notifications on the PES app, visible to over 16,000 students</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Star className="h-5 w-5 text-orange-500 mt-1 flex-shrink-0" />
                        <span>Placement of a standee in the student lounge</span>
                      </p>
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action - Contact */}
        <section className="py-16 bg-accent/5">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-playfair font-bold text-foreground mb-4">
                Ready to Join Us?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Reach out to our team to discuss sponsorship opportunities and make a difference together.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {contacts.map((contact) => (
                <div
                  key={contact.name}
                  className="bg-card rounded-lg p-6 border border-border shadow-sm"
                >
                  <h3 className="font-playfair text-xl font-semibold mb-2">{contact.name}</h3>
                  <p className="text-muted-foreground mb-4">{contact.role}</p>
                  
                  <div className="space-y-3">
                    {/* Phone */}
                    <div className="flex items-center justify-between group">
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-primary" />
                        <a
                          href={`tel:${contact.phone.replace(/\s/g, '')}`}
                          className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          {contact.phone}
                        </a>
                      </div>
                      <button
                        onClick={() => handleCopy(contact.phone, 'phone')}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        {copiedId === `phone-${contact.phone}` ? (
                          <Check className="h-4 w-4 text-green-500" />
                        ) : (
                          <Copy className="h-4 w-4 text-muted-foreground hover:text-primary" />
                        )}
                      </button>
                    </div>

                    {/* Email */}
                    <div className="flex items-center justify-between group">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-primary" />
                        <a
                          href={`mailto:${contact.email}`}
                          className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          {contact.email}
                        </a>
                      </div>
                      <button
                        onClick={() => handleCopy(contact.email, 'email')}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        {copiedId === `email-${contact.email}` ? (
                          <Check className="h-4 w-4 text-green-500" />
                        ) : (
                          <Copy className="h-4 w-4 text-muted-foreground hover:text-primary" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default JoinUs;