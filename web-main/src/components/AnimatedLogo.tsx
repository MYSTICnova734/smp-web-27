import { motion } from "framer-motion";

interface AnimatedLogoProps {
  size?: "sm" | "md" | "lg" | "xl" | "xxl";
  showText?: boolean;
}

const AnimatedLogo = ({ size = "md", showText = true }: AnimatedLogoProps) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-16 h-16",
    lg: "w-24 h-24",
    xl: "w-32 h-32", // Increased size for navbar
    xxl: "w-60 h-60" // Increased size for loading page
  };

  const textSizeClasses = {
    sm: "text-xl",
    md: "text-2xl",
    lg: "text-4xl",
    xl: "text-2xl",
    xxl: "text-5xl"
  };

  return (
    <div className="flex items-center space-x-3">
      {/* Animated Logo */}
      <motion.div
        className={`${sizeClasses[size]} relative`}
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
          duration: 1
        }}
        whileHover={{ scale: 1.1 }}
      >
        <motion.img
          src="/samarpana-logo.png"
          alt="Samarpana Logo"
          className={`${sizeClasses[size]} object-contain`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        />
        
        {/* Subtle glow effect on hover */}
        <motion.div
          className="absolute inset-0 rounded-full bg-primary/20 blur-md"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>

      {/* Animated Text */}
      {showText && (
        <div className="flex flex-col">
          <motion.span
            className={`${textSizeClasses[size]} font-playfair font-semibold text-foreground`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            Samarpana
          </motion.span>
          <motion.span
            className="text-sm text-muted-foreground"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            For Our Heroes
          </motion.span>
        </div>
      )}
    </div>
  );
};

export default AnimatedLogo;
