import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Users, TrendingUp, Eye } from "lucide-react";
import { interactionService } from "@/services/interactionService";

interface InteractionCounterProps {
  variant?: "full" | "compact" | "minimal";
  showSubmissions?: boolean;
  className?: string;
}

const InteractionCounter = ({ 
  variant = "full", 
  showSubmissions = true,
  className = "" 
}: InteractionCounterProps) => {
  const [interactionCount, setInteractionCount] = useState(0);
  const [submissionCount, setSubmissionCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setInteractionCount(interactionService.getInteractionCount());
    
    // Fetch submission count asynchronously
    const fetchSubmissionCount = async () => {
      try {
        setIsLoading(true);
        const count = await interactionService.getSubmissionCount();
        setSubmissionCount(count);
      } catch (error) {
        console.error('Error fetching submission count:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchSubmissionCount();
    
    // Refresh the counter every minute to keep it updated
    const intervalId = setInterval(fetchSubmissionCount, 60000);
    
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
    return (
      <div className={`flex items-center justify-center space-x-4 ${className}`}>
        {showSubmissions && (
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-secondary" />
            <span className="text-lg font-bold text-secondary">
              {isLoading ? "..." : submissionCount}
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
                  {isLoading ? "..." : submissionCount}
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
