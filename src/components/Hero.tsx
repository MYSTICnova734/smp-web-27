import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart } from "lucide-react";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100
      }
    }
  };

  const statsVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        delay: 1.2
      }
    }
  };

  return (
    <section id="home" className="min-h-[90vh] flex items-center justify-center bg-gradient-hero pt-10 px-4 sm:px-6">
      <div className="container mx-auto px-3">
        <motion.div
          className="max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Main Heading - Centered */}
          <motion.h1 
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-playfair font-bold text-foreground mb-4 sm:mb-6 leading-tight text-center"
            variants={itemVariants}
          >
            <motion.span 
              className="text-primary"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              Samarpana 2025
            </motion.span>
            <br />
            <motion.span 
              className="text-lg sm:text-2xl md:text-4xl lg:text-5xl font-normal text-muted-foreground"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              Honouring Our Martyrs
            </motion.span>
          </motion.h1>

          {/* Description - Justified with proper spacing */}
          <motion.p 
            className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed text-center px-2"
            variants={itemVariants}
          >
            A student-run initiative dedicated to raising awareness and funds to support the families of our brave martyrs who sacrificed everything for our nation.
          </motion.p>

          {/* CTA Buttons - Centered with proper spacing */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-8 sm:mb-10 px-4 sm:px-0"
            variants={itemVariants}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <a href="/recruitments" className="block w-full sm:w-auto">
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto bg-primary hover:bg-primary-glow text-primary-foreground font-medium px-6 sm:px-8 py-3 shadow-patriotic"
                >
                  Join Our Mission
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Button>
              </a>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <a href="/about" className="block w-full sm:w-auto">
                <Button 
                  variant="outline" 
                  size="lg"
                  className="w-full sm:w-auto border-primary text-primary hover:bg-primary hover:text-primary-foreground px-6 sm:px-8 py-3"
                >
                  Learn More
                </Button>
              </a>
            </motion.div>
          </motion.div>

          {/* Stats - Centered grid with consistent spacing */}
          <motion.div 
            className="mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 justify-items-center px-2 sm:px-0"
            variants={statsVariants}
          >
            {[
              { value: "170+", label: "Families Helped", color: "text-primary" },
              { value: "₹54 Lakhs+", label: "Funds Raised", color: "text-secondary" },
              { value: "4000+", label: "Jawans Participation", color: "text-primary" },
              { value: "1.5 Lakh+", label: "Social Media Reach", color: "text-secondary" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center p-2 sm:p-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 + index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.1 }}
              >
                <div className={`text-xl sm:text-2xl md:text-3xl font-bold mb-1 sm:mb-2 ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground leading-tight">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;