import { Calendar, MapPin, Clock, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Events = () => {
  const events = [
    {
      id: 1,
      title: "Independence Day Celebration",
      date: "August 15, 2024",
      time: "9:00 AM - 6:00 PM",
      location: "Main Auditorium",
      description: "Join us for a grand celebration of India's Independence Day with cultural performances, flag hoisting, and traditional festivities.",
      category: "Cultural",
      attendees: 500,
      status: "upcoming"
    },
    {
      id: 2,
      title: "Republic Day Parade",
      date: "January 26, 2024",
      time: "8:00 AM - 12:00 PM",
      location: "School Grounds",
      description: "Annual Republic Day parade showcasing our rich cultural heritage and patriotic spirit.",
      category: "Cultural",
      attendees: 800,
      status: "completed"
    },
    {
      id: 3,
      title: "Unity in Diversity Festival",
      date: "September 10, 2024",
      time: "10:00 AM - 8:00 PM",
      location: "Cultural Center",
      description: "A celebration of India's diverse cultures, languages, and traditions through music, dance, and food.",
      category: "Festival",
      attendees: 600,
      status: "upcoming"
    },
    {
      id: 4,
      title: "Gandhi Jayanti Memorial",
      date: "October 2, 2024",
      time: "6:00 AM - 10:00 AM",
      location: "Gandhi Memorial Hall",
      description: "Commemorating Mahatma Gandhi's teachings and principles through speeches, prayers, and community service.",
      category: "Memorial",
      attendees: 300,
      status: "upcoming"
    }
  ];

  const getStatusColor = (status: string) => {
    return status === "completed" ? "secondary" : "default";
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-background via-accent/5 to-primary/5 py-20 text-center">
          <div className="container mx-auto px-4">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              Our Activities
            </div>
            <h1 className="text-5xl md:text-6xl font-playfair font-bold mb-6">
              Events & <span className="text-primary">Programs</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join us in our mission to honor martyrs and support their families through meaningful events and community initiatives.
            </p>
          </div>
        </section>
        {/* Hero Section */}
        <section className="bg-gradient-patriotic py-16 text-center">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-playfair font-bold text-primary-foreground mb-4">
              Our Events
            </h1>
            <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
              Celebrating our nation's spirit through meaningful gatherings and cultural festivities
            </p>
          </div>
        </section>

        {/* Events Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {events.map((event) => (
                <Card key={event.id} className="group hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant={getStatusColor(event.status)} className="mb-2">
                        {event.category}
                      </Badge>
                      <Badge variant="outline">
                        {event.status}
                      </Badge>
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {event.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {event.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-foreground">
                        <Calendar className="h-4 w-4 mr-2 text-primary" />
                        {event.date}
                      </div>
                      <div className="flex items-center text-sm text-foreground">
                        <Clock className="h-4 w-4 mr-2 text-primary" />
                        {event.time}
                      </div>
                      <div className="flex items-center text-sm text-foreground">
                        <MapPin className="h-4 w-4 mr-2 text-primary" />
                        {event.location}
                      </div>
                      <div className="flex items-center text-sm text-foreground">
                        <Users className="h-4 w-4 mr-2 text-primary" />
                        {event.attendees} attendees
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
              Join Our Upcoming Events
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Be part of our community celebrations and help us honor our nation's rich heritage and values.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#contact" 
                className="bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90 transition-colors font-medium"
              >
                Get Event Updates
              </a>
              <a 
                href="#about" 
                className="border border-primary text-primary px-6 py-3 rounded-md hover:bg-primary hover:text-primary-foreground transition-colors font-medium"
              >
                Learn More About Us
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Events;