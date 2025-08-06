import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, ExternalLink, Trophy, Users, Heart } from "lucide-react";

const NewsSpotlight = () => {
  const newsItems = [
    {
      id: 1,
      title: "₹10 Lakh Raised for Martyr Families",
      description: "Our recent fundraising campaign successfully raised ₹10 lakh to support families of brave martyrs from Karnataka region.",
      date: "15 Jan 2024",
      category: "Fundraising",
      icon: <Heart className="h-5 w-5" />,
      image: "/placeholder.svg"
    },
    {
      id: 2,
      title: "Honor Ceremony at PES University",
      description: "A special ceremony was organized to honor local martyrs with participation from over 500 students and faculty members.",
      date: "28 Dec 2023",
      category: "Event",
      icon: <Trophy className="h-5 w-5" />,
      image: "/placeholder.svg"
    },
    {
      id: 3,
      title: "200+ Student Volunteers Join Mission",
      description: "Record number of students have joined our mission to support martyr families across Bengaluru and surrounding areas.",
      date: "10 Dec 2023",
      category: "Community",
      icon: <Users className="h-5 w-5" />,
      image: "/placeholder.svg"
    }
  ];

  const achievements = [
    { number: "500+", label: "Families Supported" },
    { number: "₹50L+", label: "Funds Raised" },
    { number: "25+", label: "Events Organized" },
    { number: "10K+", label: "Lives Impacted" }
  ];

  return (
    <section className="py-16 bg-accent/5">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              Latest Updates
            </div>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
              News & <span className="text-primary">Spotlight</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Stay updated with our latest initiatives, events, and the impact we're making in supporting martyr families.
            </p>
          </motion.div>
        </div>

        {/* Achievements Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {achievements.map((achievement, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {achievement.number}
              </div>
              <div className="text-sm text-muted-foreground">
                {achievement.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="group hover:shadow-lg transition-all duration-300 h-full">
                <CardHeader>
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="secondary" className="flex items-center gap-1">
                      {item.icon}
                      {item.category}
                    </Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-1" />
                      {item.date}
                    </div>
                  </div>
                  
                  <div className="aspect-video bg-accent/20 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-muted-foreground text-sm">News Image</span>
                  </div>
                  
                  <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-3">
                    {item.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <button className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-medium">
                    Read More
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a
            href="/events"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90 transition-colors font-medium"
          >
            View All Updates
            <ExternalLink className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsSpotlight;
