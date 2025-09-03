import { Calendar, MapPin, ImageIcon, Instagram } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Events = () => {
  const events = [
    {
      id: 1,
      title: "Donation Drive",
      date: "July  5 & 6, 2025",
      location: "Orphanages across Bangalore",
      description: "Every laugh, every moment of connection reminded us what Samarpana is truly about- spreading love, showing up, and giving back with heart.",
      category: "Charity",
      status: "Completed",
      instagramLink: "https://www.instagram.com/p/DMP4mxsSTWt/"
    },
    {
      id: 2,
      title: "Veero Ki Rakhi",
      date: "August 8, 2025",
      location: "OAT",
      description: "Some promises travel all the way to the frontlines, let’s remember our brothers and sisters at the border, this Rakshabandhan.",
      category: "Cultural",
      status: "completed",
      instagramLink: "https://www.instagram.com/p/DNGdNzRyVaF/"
    },
    {
      id: 3,
      title: "Independence Day Celebration",
      date: "August 15, 2025",
      location: "OAT",
      description: "Celebrating the 79th Independence Day, every moment was a reminder of the sacrifices that gifted us freedom and the unity that keeps it alive. Jai Hind!",
      category: "Cultural",
      status: "completed",
      instagramLink: "https://www.instagram.com/p/DNZqTn8yCT5/?img_index=1"
    },
  
  ];

  const getStatusColor = (status: string) => {
    return status === "completed" ? "secondary" : "default";
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
    <main className="container mx-auto px-4 md:px-6 py-24">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background via-accent/5 to-primary/5 py-10 text-center">
          <div className="container mx-auto px-3">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              Our Activities
            </div>
            <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6">
              Events & <span className="text-primary">Programs</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join us in our mission to honour martyrs and support their families through meaningful events and community initiatives.
            </p>
          </div>
        </section>

        {/* Events List */}
        <section className="py-10">
          <div className="container mx-auto px-3">
            <h2 className="text-3xl font-playfair font-bold text-center mb-6">
              Our <span className="text-primary">Events</span>
            </h2>
            
            <div className="space-y-16">
              {events.map((event, index) => (
                <div 
                  key={event.id} 
                  className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-4`}
                >
                  {/* Image Container */}
                  <div className="md:w-1/2 bg-accent/10 rounded-lg flex items-center justify-center min-h-[300px] overflow-hidden">
                    {event.title === "Veero Ki Rakhi" ? (
                      <img 
                        src="/smp_imgs/veeron-ki-rakhi.png" 
                        alt="Veeron Ki Rakhi" 
                        className="w-full h-full object-cover"
                      />
                    ) : event.title === "Donation Drive" ? (
                      <img 
                        src="/smp_imgs/donation-drive.jpg" 
                        alt="Donation Drive" 
                        className="w-full h-full object-cover"
                      />
                    ) : event.title === "Independence Day Celebration" ? (
                      <img 
                        src="/smp_imgs/independence-day.JPG" 
                        alt="Independence Day" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-center p-6">
                        <ImageIcon className="h-16 w-16 mx-auto text-muted-foreground/40 mb-4" />
                        <p className="text-muted-foreground/60 font-medium">Event Image Placeholder</p>
                      </div>
                    )}
                  </div>
                  
                  {/* Event Card */}
                  <div className="md:w-1/2">
                    <Card className="h-full flex flex-col hover:shadow-lg transition-all duration-300">
                      <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                          <Badge variant={getStatusColor(event.status)} className="mb-2">
                            {event.category}
                          </Badge>
                          <Badge variant="outline">
                            {event.status}
                          </Badge>
                        </div>
                        <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                          {event.title}
                        </CardTitle>
                        <CardDescription className="text-muted-foreground">
                          {event.description}
                        </CardDescription>
                      </CardHeader>
                      
                      <CardContent className="flex-grow">
                        <div className="space-y-4">
                          <div className="flex items-center text-sm text-foreground">
                            <Calendar className="h-4 w-4 mr-2 text-primary" />
                            {event.date}
                          </div>
                          
                          {event.location && (
                            <div className="flex items-center text-sm text-foreground">
                              <MapPin className="h-4 w-4 mr-2 text-primary" />
                              {event.location}
                            </div>
                          )}
                        </div>
                      </CardContent>
                      
                      <CardFooter>
                        <a 
                          href={event.instagramLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                        >
                          <Instagram className="h-4 w-4 mr-2" />
                          Learn more on Instagram
                        </a>
                      </CardFooter>
                    </Card>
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

export default Events;