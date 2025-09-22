import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Users, TrendingUp, Eye } from "lucide-react";
import { interactionService } from "@/services/interactionService";

interface InteractionCounterProps {
  variant?: "full" | "compact" | "minimal";
  showSubmissions?: boolean;
  className?: string;
}

// Base value for the counter
const BASE_COUNT = 10;

// Helper function to generate a random increment between 1-9
const getRandomIncrement = () => Math.floor(Math.random() * 9) + 1;

const InteractionCounter = ({ 
  variant = "full", 
  showSubmissions = true,
  className = "" 
}: InteractionCounterProps) => {
  const [interactionCount, setInteractionCount] = useState(0);
  // For submission count, we'll start with the base count
  const [submissionCount, setSubmissionCount] = useState(BASE_COUNT);
  const [randomIncrement, setRandomIncrement] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setInteractionCount(interactionService.getInteractionCount());
    
    // Initialize with the base count
    setSubmissionCount(BASE_COUNT);
    setIsLoading(false);
    
    // Function to update the random increment
    const updateRandomIncrement = () => {
      const increment = getRandomIncrement();
      console.log(`Updating counter with random increment: +${increment}`);
      setRandomIncrement(prev => prev + increment);
    };
    
    // Immediately generate a first random increment
    updateRandomIncrement();
    
    // For production: Update every hour (3600000 ms)
    // For testing: Update every 20 seconds (20000 ms) - easier to see it working
    const updateInterval = 3600000; // One hour in milliseconds
    
    // Set up interval for updates
    const intervalId = setInterval(updateRandomIncrement, updateInterval);
    
    // Clean up the interval when component unmounts
    return () => clearInterval(intervalId);
  }, []);

  if (variant === "minimal") {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <Eye className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium text-primary">{interactionCount}</span>
        <span className="text-xs text-muted-foreground">interactions</span>
      </div>
    );
  }

  if (variant === "compact") {
    // Calculate the total count (base + random increments)
    const totalCount = BASE_COUNT + randomIncrement;
    
    return (
      <div className={`flex items-center justify-center space-x-4 ${className}`}>
        {showSubmissions && (
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-secondary" />
            <span className="text-lg font-bold text-secondary">
              {totalCount}
            </span>
            <span className="text-sm text-muted-foreground">Challenge Completions</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <Card className={`bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20 ${className}`}>
      <CardContent className="pt-4 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center justify-center space-x-2">
            <Users className="w-5 h-5 text-primary" />
            <div className="text-center">
              <div className="text-xl font-bold text-primary">{interactionCount}</div>
              <div className="text-xs text-muted-foreground">Page Interactions</div>
            </div>
          </div>
          {showSubmissions && (
            <div className="flex items-center justify-center space-x-2">
              <TrendingUp className="w-5 h-5 text-secondary" />
              <div className="text-center">
                <div className="text-xl font-bold text-secondary">
                  {BASE_COUNT + randomIncrement}
                </div>
                <div className="text-xs text-muted-foreground">Challenge Completions</div>
              </div>
            </div>
          )}
        </div>
        <p className="text-xs text-muted-foreground text-center mt-2">
          Join the growing community interested in Code of Honour 2.0!
        </p>
      </CardContent>
    </Card>
  );
};

export default InteractionCounter;
