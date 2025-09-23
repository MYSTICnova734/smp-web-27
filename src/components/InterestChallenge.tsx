import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { interactionService } from "@/services/interactionService";
import InteractionCounter from "./InteractionCounter";
import { 
  Loader2, 
  CheckCircle, 
  Puzzle, 
  Brain, 
  Gamepad2, 
  Trophy,
  Lightbulb,
  Target,
  Code,
  Shield
} from "lucide-react";

type ChallengeType = "puzzle" | "quiz" | "game";

interface Challenge {
  id: string;
  type: ChallengeType;
  title: string;
  description: string;
  icon: React.ReactNode;
  difficulty: "Easy" | "Medium" | "Hard";
}

const InterestChallenge = () => {
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [puzzleAnswer, setPuzzleAnswer] = useState("");
  const { toast } = useToast();

  const challenges: Challenge[] = [
    {
      id: "puzzle-1",
      type: "puzzle",
      title: "Code Cipher Challenge",
      description: "Decode this message to show your interest in cybersecurity!",
      icon: <Puzzle className="w-6 h-6" />,
      difficulty: "Medium"
    }
  ];

  // Load completion status from localStorage
  useEffect(() => {
    const completed = localStorage.getItem('hackathon_challenge_completed');
    if (completed) {
      setIsCompleted(true);
    }
  }, []);

  const handleChallengeSelect = (challenge: Challenge) => {
    setSelectedChallenge(challenge);
  };

  const handlePuzzleSubmit = () => {
    if (puzzleAnswer.toLowerCase().trim() === "samarpana") {
      completeChallenge();
    } else {
      toast({
        title: "Incorrect Answer",
        description: "Try again! Hint: Numbers represent letters (A=1, B=2, etc.)",
        variant: "destructive",
      });
    }
  };


  const completeChallenge = async () => {
    setIsLoading(true);
    
    try {
      // Record the challenge completion
      const challengeData = {
        challengeType: selectedChallenge?.type,
        challengeTitle: selectedChallenge?.title,
        difficulty: selectedChallenge?.difficulty,
        completionTime: new Date().toISOString()
      };
      
      await interactionService.addSubmission(challengeData);
      setIsCompleted(true);
      localStorage.setItem('hackathon_challenge_completed', 'true');
      
      toast({
        title: "Challenge Completed! 🎉",
        description: "Your interest in Code of Honour 2.0 has been recorded!",
      });
    } catch (error) {
      console.error('Error completing challenge:', error);
      toast({
        title: "Submission Error",
        description: "There was a problem recording your interest. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resetChallenge = () => {
    setSelectedChallenge(null);
    setIsCompleted(false);
    setPuzzleAnswer("");
    localStorage.removeItem('hackathon_challenge_completed');
  };

  if (isCompleted) {
    return (
      <div className="space-y-6">
        <InteractionCounter variant="compact" showSubmissions={true} />
        
        <Card className="text-center border-green-200 bg-green-50 dark:bg-green-950/20">
          <CardContent className="pt-6">
            <Trophy className="w-16 h-16 mx-auto mb-4 text-green-500" />
            <h3 className="text-2xl font-bold text-green-700 dark:text-green-300 mb-2">
              Challenge Completed! 🎉
            </h3>
            <p className="text-green-600 dark:text-green-400 mb-4">
              Congratulations! You've successfully shown your interest in Code of Honour 2.0.
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              Your participation has been recorded. We'll keep you updated about the hackathon!
            </p>
            <div className="flex gap-2 justify-center">
              <Button onClick={resetChallenge} variant="outline" className="border-green-300 text-green-700 hover:bg-green-100">
                Try Another Challenge
              </Button>
              <Button onClick={() => {
                setIsCompleted(false);
                setSelectedChallenge(null);
                localStorage.removeItem('hackathon_challenge_completed');
              }} variant="outline">
                Back to Challenges
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (selectedChallenge) {
    return (
      <div className="space-y-6">
        <InteractionCounter variant="compact" showSubmissions={true} />
        
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {selectedChallenge.icon}
                <div>
                  <CardTitle>{selectedChallenge.title}</CardTitle>
                  <CardDescription>{selectedChallenge.description}</CardDescription>
                </div>
              </div>
              <Badge variant="outline">{selectedChallenge.difficulty}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {selectedChallenge.type === "puzzle" && (
              <div className="space-y-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Code className="w-5 h-5 text-primary" />
                    Decode This Message:
                  </h4>
                  <div className="font-mono text-lg bg-background p-3 rounded border">
                    19 1 13 1 18 16 1 14 1
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Your Answer:</label>
                  <input
                    type="text"
                    value={puzzleAnswer}
                    onChange={(e) => setPuzzleAnswer(e.target.value)}
                    placeholder="Enter the decoded message"
                    className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  />
                </div>
                
                <Button onClick={handlePuzzleSubmit} disabled={!puzzleAnswer.trim()}>
                  Submit Answer
                </Button>
              </div>
            )}


            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setSelectedChallenge(null)}>
                Back to Challenges
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <InteractionCounter variant="compact" showSubmissions={true} />
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-primary" />
            Show Your Interest in Code of Honour 2.0
          </CardTitle>
          <CardDescription>
            Complete the code cipher challenge below to express your interest in our hackathon!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-w-md mx-auto">
            {challenges.map((challenge) => (
              <Card 
                key={challenge.id} 
                className="cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105 border-2 hover:border-primary/50"
                onClick={() => handleChallengeSelect(challenge)}
              >
                <CardContent className="pt-6">
                  <div className="text-center space-y-3">
                    <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      {challenge.icon}
                    </div>
                    <h3 className="font-semibold text-lg">{challenge.title}</h3>
                    <p className="text-muted-foreground">{challenge.description}</p>
                    <Badge variant="outline" className="text-sm">
                      {challenge.difficulty}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
            <h4 className="font-semibold text-primary mb-2">Why Complete a Challenge?</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Express your interest in Code of Honour 2.0</li>
              <li>• Join the growing community of participants</li>
              <li>• Get updates about the hackathon</li>
              <li>• Show your problem-solving skills</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InterestChallenge;
