import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Users, CheckCircle, Sparkles, Lock, Eye, EyeOff, Calendar, Loader2 } from "lucide-react";
import { counterService } from "@/lib/supabase";

const InterestForm = () => {
  const [crypticAnswer, setCrypticAnswer] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [hasAlreadySolved, setHasAlreadySolved] = useState(false);
  const [counter, setCounter] = useState(0);
  const [showChallenge, setShowChallenge] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Load initial data
  useEffect(() => {
    loadInitialData();
    
    // Subscribe to real-time counter updates
    const unsubscribe = counterService.subscribeToCounter('cryptic_code_solvers', (newCount) => {
      console.log('Real-time counter update:', newCount);
      setCounter(newCount);
    });

    return unsubscribe;
  }, []);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      console.log('Loading initial data...');
      
      // Load counter from Supabase
      const count = await counterService.getCounter('cryptic_code_solvers');
      console.log('Loaded counter:', count);
      setCounter(count);
      
      // Load local user data
      const solved = localStorage.getItem('user_solved_cryptic');
      setHasAlreadySolved(!!solved);
      console.log('User already solved:', !!solved);
      
      const challengeRevealed = localStorage.getItem('challenge_revealed');
      setShowChallenge(!!challengeRevealed);
      console.log('Challenge revealed:', !!challengeRevealed);
      
    } catch (error) {
      console.error('Error loading initial data:', error);
      // Fallback to localStorage for counter
      const localCounter = localStorage.getItem('cryptic_counter');
      const fallbackCount = localCounter ? parseInt(localCounter) : 0;
      console.log('Using fallback counter:', fallbackCount);
      setCounter(fallbackCount);
    } finally {
      setLoading(false);
    }
  };

  const handleRevealChallenge = () => {
    console.log('Revealing challenge...');
    setShowChallenge(true);
    localStorage.setItem('challenge_revealed', 'true');
  };

  const handleHideChallenge = () => {
    console.log('Hiding challenge...');
    setShowChallenge(false);
    localStorage.removeItem('challenge_revealed');
  };

  const handleCrypticSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (submitting) return;
    
    // New answer: 19=S, 1=A, 13=M, 1=A, 18=R, 16=P, 1=A, 14=N, 1=A = SAMARPANA
    const correctAnswer = "SAMARPANA";
    console.log('Submitted answer:', crypticAnswer.trim().toUpperCase());
    
    if (crypticAnswer.trim().toUpperCase() === correctAnswer) {
      setSubmitting(true);
      console.log('Correct answer! Incrementing counter...');
      
      try {
        if (!hasAlreadySolved) {
          console.log('User hasn\'t solved before, incrementing...');
          // Increment counter in Supabase
          const newCount = await counterService.incrementCounter('cryptic_code_solvers');
          console.log('New counter value:', newCount);
          setCounter(newCount);
          
          // Update local storage
          localStorage.setItem('user_solved_cryptic', 'true');
          localStorage.setItem('cryptic_counter', newCount.toString());
          setHasAlreadySolved(true);
        } else {
          console.log('User already solved, not incrementing');
        }
        setShowSuccess(true);
      } catch (error) {
        console.error('Error updating counter:', error);
        // Fallback to local increment
        if (!hasAlreadySolved) {
          const localCount = counter + 1;
          console.log('Using fallback local increment:', localCount);
          setCounter(localCount);
          localStorage.setItem('cryptic_counter', localCount.toString());
          localStorage.setItem('user_solved_cryptic', 'true');
          setHasAlreadySolved(true);
        }
        setShowSuccess(true);
      } finally {
        setSubmitting(false);
      }
    } else {
      alert("Incorrect answer! Try again. Hint: Convert numbers to letters (A=1, B=2, etc.) to find a Sanskrit word meaning 'dedication'!");
    }
  };

  // Debug info (remove this in production)
  const debugInfo = {
    supabaseUrl: import.meta.env.VITE_SUPABASE_URL ? 'Configured' : 'Not configured',
    supabaseKey: import.meta.env.VITE_SUPABASE_ANON_KEY ? 'Configured' : 'Not configured',
    counter,
    loading,
    showChallenge,
    hasAlreadySolved
  };
  console.log('Debug info:', debugInfo);

  return (
    <div className="space-y-8">
      {/* Debug panel - remove in production */}
      {import.meta.env.DEV && (
        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="pt-4">
            <h4 className="font-semibold text-yellow-800 mb-2">Debug Info (Dev Only)</h4>
            <pre className="text-xs text-yellow-700">
              {JSON.stringify(debugInfo, null, 2)}
            </pre>
          </CardContent>
        </Card>
      )}

      {/* Challenge Reveal Section */}
      <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/20">
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-4">
              {showChallenge ? (
                <Trophy className="w-8 h-8 text-primary" />
              ) : (
                <Lock className="w-8 h-8 text-primary" />
              )}
            </div>
            <h3 className="text-2xl font-bold text-primary mb-2">
              {showChallenge ? "Cryptic Code Challenge" : "Secret Challenge Awaits!"}
            </h3>
            
            {!showChallenge ? (
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-2 text-muted-foreground mb-4">
                  <Lock className="w-5 h-5" />
                  <span className="text-lg">Think you can crack our secret code?</span>
                </div>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  We've prepared a special cryptic challenge to test your problem-solving skills. 
                  Are you ready to prove you have what it takes for Code of Honour 2.0?
                </p>
                <Button 
                  onClick={handleRevealChallenge}
                  className="px-8 py-3 text-lg"
                  size="lg"
                >
                  <Eye className="w-5 h-5 mr-2" />
                  Accept the Challenge
                </Button>
                <p className="text-xs text-muted-foreground mt-4">
                  💡 This is your chance to showcase your skills before the main event!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-2 text-muted-foreground mb-4">
                  <Users className="w-5 h-5" />
                  <span className="text-lg">
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Loading count...
                      </span>
                    ) : counter === 0 ? (
                      "Be the first to crack the code!"
                    ) : (
                      `${counter} solver${counter !== 1 ? 's' : ''} have cracked the code!`
                    )}
                  </span>
                </div>
                {counter > 0 && !loading && (
                  <div className="text-sm text-primary/80">
                    🏆 Join the growing community of code crackers!
                  </div>
                )}
                <div className="mt-4">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={handleHideChallenge}
                    className="text-xs"
                  >
                    <EyeOff className="w-4 h-4 mr-1" />
                    Hide Challenge
                  </Button>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Cryptic Code Section - Only show when revealed */}
      {showChallenge && (
        <Card className="border-2 border-dashed border-primary/30">
          <CardContent className="pt-6">
            <div className="text-center mb-6">
              <h4 className="text-xl font-bold mb-4">🔐 Crack the Cryptic Code</h4>
              <div className="p-4 bg-muted/50 rounded-lg font-mono text-lg mb-4">
                "19-1-13-1-18-16-1-14-1"
              </div>
              {/* <p className="text-sm text-muted-foreground mb-2">
                Hint: Numbers to letters (A=1, B=2, etc.) to form a Sanskrit word meaning 'dedication'
              </p> */}
              <p className="text-xs text-muted-foreground">
                💡 Think about what drives our armed forces and this hackathon's purpose...
              </p>
            </div>

            {showSuccess ? (
              <div className="text-center p-6 bg-white-50 dark:bg-white-950/20 rounded-lg border border-green-200 dark:border-green-800">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
                  <Sparkles className="w-8 h-8 text-yellow-500 animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-black-700 dark:text-black-300 mb-2">
                  🎉 Congratulations!
                </h3>
                <p className="text-black-600 dark:text-black-400 mb-4">
                  You've successfully solved the cryptic code! The answer was <strong>SAMARPANA</strong>.
                </p>
                <div className="mb-4 p-3 bg-white-100 dark:bg-white-900/30 rounded-lg border border-primary/20 border-colors-primary/30">
                  <p className="text-sm text-orange-700 dark:text-black-300">
                    <strong>Explanation:</strong> 19→S, 1→A, 13→M, 1→A, 18→R, 16→P, 1→A, 14→N, 1→A = "SAMARPANA"
                  </p>
                  <p className="text-xs text-orange-600 dark:text-orange-400 mt-2">
                    <em>Samarpana</em> (समर्पण) means "dedication" or "surrender" in Sanskrit - the very essence of service to our nation.
                  </p>
                </div>
                {!hasAlreadySolved && (
                  <p className="text-sm text-green-600 dark:text-green-400 mb-4">
                    You are solver #{counter}! 🏆
                  </p>
                )}
                <div className="mt-4 p-4 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20">
                  <h4 className="font-semibold text-primary mb-2">Ready for the Real Challenge?</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    You've proven your problem-solving skills! Now join <strong>Code of Honour 2.0</strong> and compete with the best minds in Karnataka.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCrypticSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="cryptic-answer">Your Answer</Label>
                  <Input
                    id="cryptic-answer"
                    value={crypticAnswer}
                    onChange={(e) => setCrypticAnswer(e.target.value)}
                    placeholder="Enter your answer..."
                    className="text-center font-mono"
                    disabled={submitting}
                  />
                </div>
                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Answer"
                  )}
                </Button>
                {hasAlreadySolved && (
                  <p className="text-sm text-muted-foreground text-center">
                    ✅ You've already solved this puzzle! You can still submit to see the solution.
                  </p>
                )}
              </form>
            )}
          </CardContent>
        </Card>
      )}

      {/* Event Information Card */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-center space-y-6">
            <div>
              <h4 className="text-2xl font-bold text-primary mb-3">Ready to Join Code of Honour 2.0?</h4>
              <p className="text-muted-foreground text-lg mb-6">
                {showSuccess 
                  ? "You've shown your problem-solving skills. Now it's time for the real challenge!"
                  : "Test your skills with our cryptic challenge and then register for the main event!"
                }
              </p>
            </div>

            {/* Quick Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                <Calendar className="w-8 h-8 mx-auto mb-2 text-primary" />
                <h5 className="font-semibold mb-1">Registration</h5>
                <p className="text-sm text-muted-foreground">Opens on Unstop<br/>Sep 25 - Oct 1</p>
              </div>
              
              <div className="p-4 bg-secondary/5 rounded-lg border border-secondary/20">
                <Trophy className="w-8 h-8 mx-auto mb-2 text-secondary" />
                <h5 className="font-semibold mb-1">Prize Pool</h5>
                <p className="text-sm text-muted-foreground">₹50,000<br/>+ Recognition</p>
              </div>
              
              <div className="p-4 bg-white rounded-lg border-2 border-orange-500/20">
                <Users className="w-8 h-8 mx-auto mb-2 text-orange-500" />
                <h5 className="font-semibold mb-1">Team Size</h5>
                <p className="text-sm text-muted-foreground">3-4 Members<br/>₹75 per person</p>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-r from-primary/10 via-secondary/5 to-accent/10 rounded-lg border border-primary/20">
              <h5 className="font-semibold text-primary mb-2">🚀 What's Next?</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  {showSuccess ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>You've proven your coding skills</span>
                    </>
                  ) : (
                    <>
                      <div className="w-4 h-4 border-2 border-primary/30 rounded"></div>
                      <span>Solve the cryptic challenge</span>
                    </>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary/30 rounded"></div>
                  <span>Wait for Unstop registration</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary/30 rounded"></div>
                  <span>Form your dream team</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary/30 rounded"></div>
                  <span>Choose your defense track</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InterestForm;
