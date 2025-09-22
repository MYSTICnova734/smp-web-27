import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, ExternalLink, Trophy, Users, Heart, Flag, Gift, Ribbon } from "lucide-react";
import { Link } from "react-router-dom";

const NewsSpotlight = () => {
  const newsItems = [
    {
      id: 1,
      title: "Independence Day Celebration",
      description: "Independence Day at PES was an occasion of jubilation with flag hoisting, inspiring speeches, and performances celebrating our nation's spirit.",
      date: "15 Aug 2025",
      category: "Event",
      icon: <Flag className="h-5 w-5" />,
      image: "/smp_imgs/independence-day.JPG",
      slug: "independence-day",
      instagramLink: "https://www.instagram.com/p/DMfjGrrypkV/"
    },
    
    {
      id: 2,
      title: "Extensive Donation Drive",
      description: "The Samarpana Team organized a donation drive supporting underprivileged communities, engaging with fifteen orphanages and two old-age homes.",
      date: "10 Jun 2025",
      category: "Community",
      icon: <Gift className="h-5 w-5" />,
      image: "/smp_imgs/donation-drive.jpg",
      slug: "donation-drive",
      instagramLink: "https://www.instagram.com/p/DNZqTn8yCT5/"
    },



    {
      id: 3,
      title: "Veeron ki Rakhi Celebration",
      description: "PES celebrated Veeron Ki Rakhi to honor our brave soldiers with heartfelt messages and postcards from students, faculty, and staff.",
      date: "30 Jul 2025",
      category: "Event",
      icon: <Ribbon className="h-5 w-5" />,
      image: "/smp_imgs/veeron-ki-rakhi.png",
      slug: "veeron-ki-rakhi",
      instagramLink: "https://www.instagram.com/p/DNI73AQyEar/"
    }
  ];

  const achievements = [
    { number: "500+", label: "Families Supported" },
    { number: "₹50L+", label: "Funds Raised" },
    { number: "25+", label: "Events Organized" },
    { number: "10K+", label: "Lives Impacted" }
  ];

  return (
    <section className="py-12 bg-accent/5">
      <div className="container mx-auto px-3">
        {/* Section Header */}
        <div className="text-center mb-8">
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

        

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {newsItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link to={`/news/${item.slug}`} className="block h-full">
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
                    
                    <div className="aspect-video rounded-lg mb-4 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    
                    <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-3">
                      {item.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-medium">
                      Read More
                      <ExternalLink className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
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
