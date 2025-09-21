import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Trophy, Clock, Code, Lightbulb, Target } from "lucide-react";
import InterestForm from "@/components/InterestForm";

const Hackathon = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "tracks", label: "Tracks" },
    { id: "schedule", label: "Schedule" },
    { id: "prizes", label: "Prizes" },
    { id: "rules", label: "Rules" },
    { id: "interest", label: "Interest Form" },
    { id: "register", label: "Register" },
  ];

  return (
    <div className="min-h-screen font-inter">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="outline" className="mb-4 text-primary border-primary">
              <Code className="w-4 h-4 mr-2" />
              Hackathon
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
              Code of Honour 2.0
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              A state-level coding event for university students across Karnataka. 
              Nurture your interest in Mathematics, Coding and Cybersecurity to strengthen our armed forces.
            </p>
            
            {/* Key Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Calendar className="w-8 h-8 mx-auto mb-3 text-primary" />
                  <h3 className="font-semibold mb-2">Registration Deadline</h3>
                  <p className="text-muted-foreground">Oct 1, 2025</p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <MapPin className="w-8 h-8 mx-auto mb-3 text-primary" />
                  <h3 className="font-semibold mb-2">Location</h3>
                  <p className="text-muted-foreground">Online + PES University</p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Users className="w-8 h-8 mx-auto mb-3 text-primary" />
                  <h3 className="font-semibold mb-2">Team Size</h3>
                  <p className="text-muted-foreground">3-4 Members</p>
                </CardContent>
              </Card>
              
              <Card className="text-center">
                <CardContent className="pt-6">
                  <Trophy className="w-8 h-8 mx-auto mb-3 text-primary" />
                  <h3 className="font-semibold mb-2">Total Prize</h3>
                  <p className="text-muted-foreground">₹50,000</p>
                </CardContent>
              </Card>
            </div>

            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Lightbulb className="w-5 h-5 mr-2" />
              Register Now
            </Button>
          </div>
        </div>
      </section>

      {/* Tabbed Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {tabs.map((tab) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "outline"}
                onClick={() => setActiveTab(tab.id)}
                className="min-w-[120px]"
              >
                {tab.label}
              </Button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="max-w-4xl mx-auto">
            {activeTab === "overview" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="w-6 h-6 text-primary" />
                    Event Overview
                  </CardTitle>
                  <CardDescription>
                    Everything you need to know about Code of Honour 2.0
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">About Code of Honour 2.0</h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      <strong>Code of Honour 2.0</strong> is a prestigious state-level hackathon that brings together 
                      the brightest minds from universities across Karnataka to develop innovative solutions for 
                      defense and military applications. This flagship event combines technical excellence with 
                      the noble cause of supporting our armed forces and their families.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Organized by <strong>Team Shunya</strong> (Official Mathematics Club of PES University) and 
                      <strong> Team Samarpana</strong> (student initiative for martyr families), this hackathon 
                      challenges participants to leverage cutting-edge technologies including AI, robotics, 
                      cybersecurity, and software development to solve real-world defense challenges.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      The event features a two-stage competition: an online CTF challenge and idea submission 
                      round, followed by an on-campus hackathon for the top 36 teams. With a total prize pool 
                      of ₹50,000 and recognition from industry experts, Code of Honour 2.0 offers an unparalleled 
                      platform for students to make a meaningful impact on national security.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Event Structure</h3>
                    <div className="space-y-4">
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-semibold mb-2">Round 1 (Online Selection)</h4>
                        <p className="text-muted-foreground text-sm">
                          Teams will take part in a Capture The Flag (CTF) challenge. Alongside the CTF, 
                          teams will also propose an innovative idea under the given tracks and submit a 
                          presentation outlining their solution.
                        </p>
                      </div>
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-semibold mb-2">Round 2 (On-Campus Hackathon)</h4>
                        <p className="text-muted-foreground text-sm">
                          The top 36 teams will be invited for the offline round, where they will further 
                          develop their ideas into projects under the five defense-related tracks.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">Defense-Related Tracks</h3>
                    <p className="text-muted-foreground mb-4">
                      Participants can choose from five specialized tracks focusing on different aspects of defense technology:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      <li>Machine Learning/Generative AI in Operational Technology for Military Intelligence</li>
                      <li>Robotics/Surveillance Technology</li>
                      <li>Cybersecurity for Military Intelligence</li>
                      <li>DevTools</li>
                      <li>Open Innovation</li>
                    </ul>
                    <p className="text-sm text-muted-foreground mt-4">
                      <strong>Note:</strong> For detailed information about each track and problem areas, visit the <strong>Tracks</strong> tab.
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "tracks" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-6 h-6 text-primary" />
                    Defense-Related Tracks
                  </CardTitle>
                  <CardDescription>
                    Choose your focus area and develop innovative solutions for defense applications
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Track 1 */}
                  <div className="p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border border-primary/20">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Code className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-primary mb-2">
                          Machine Learning/Generative AI in Operational Technology for Military Intelligence
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          Leverage cutting-edge AI and machine learning technologies to enhance military operations, 
                          intelligence gathering, and decision-making processes.
                        </p>
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-medium text-sm mb-2">Key Problem Areas:</h4>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                Predictive analytics for threat assessment
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                Automated intelligence report generation
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                Real-time battlefield decision support
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                Pattern recognition in surveillance data
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                AI-powered logistics optimization
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                Natural language processing for intel
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Track 2 */}
                  <div className="p-6 bg-gradient-to-r from-secondary/10 to-secondary/5 rounded-lg border border-secondary/20">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Target className="w-6 h-6 text-secondary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-secondary mb-2">
                          Robotics/Surveillance Technology
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          Develop autonomous systems, robotic solutions, and advanced surveillance technologies 
                          for modern defense applications and operational efficiency.
                        </p>
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-medium text-sm mb-2">Key Problem Areas:</h4>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                                Autonomous reconnaissance drones
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                                Smart surveillance camera networks
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                                Robotic systems for hazardous environments
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                                Real-time object detection and tracking
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                                Swarm robotics for coordinated operations
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                                Unmanned ground vehicle systems
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Track 3 */}
                  <div className="p-6 bg-gradient-to-r from-red-50 to-red-100 dark:from-red-950/20 dark:to-red-900/10 rounded-lg border border-red-200 dark:border-red-800">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Code className="w-6 h-6 text-red-600 dark:text-red-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-red-700 dark:text-red-300 mb-2">
                          Cybersecurity for Military Intelligence
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          Strengthen digital defenses, secure military communications, and protect critical 
                          infrastructure from cyber threats and attacks.
                        </p>
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-medium text-sm mb-2">Key Problem Areas:</h4>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                                Secure communication protocols
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                                Intrusion detection and prevention
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                                Cryptographic solutions for classified data
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                                Network security monitoring tools
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                                Zero-trust architecture implementation
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                                Cyber threat intelligence platforms
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Track 4 */}
                  <div className="p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg border border-primary/20">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Lightbulb className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-primary mb-2">
                          DevTools
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          Create specialized development tools, frameworks, and platforms to enhance 
                          military software development, testing, and deployment processes.
                        </p>
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-medium text-sm mb-2">Key Problem Areas:</h4>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                Military-specific development frameworks
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                Automated testing and deployment pipelines
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                Code analysis and security scanning tools
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                Collaborative development platforms
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                Performance monitoring and optimization
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                Version control and asset management
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Track 5 */}
                  <div className="p-6 bg-gradient-to-r from-muted/20 to-muted/10 rounded-lg border border-muted-foreground/20">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-muted-foreground/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Users className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-muted-foreground mb-2">
                          Open Innovation
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          Explore creative and innovative solutions that don't fit into traditional categories 
                          but address critical defense needs and challenges.
                        </p>
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-medium text-sm mb-2">Key Problem Areas:</h4>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full"></div>
                                Innovative training and simulation systems
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full"></div>
                                Human-machine interface improvements
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full"></div>
                                Resource management and optimization
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full"></div>
                                Environmental monitoring for operations
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full"></div>
                                Novel approaches to defense challenges
                              </li>
                              <li className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full"></div>
                                Cross-domain integration solutions
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-primary/5 rounded-lg border border-primary/20">
                    <h4 className="font-semibold text-primary mb-3">How to Choose Your Track</h4>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>• <strong>Consider your team's expertise:</strong> Choose a track that aligns with your technical skills and interests</p>
                      <p>• <strong>Think about impact:</strong> Select a problem area where your solution can make a real difference</p>
                      <p>• <strong>Be innovative:</strong> Don't be afraid to propose novel approaches within your chosen track</p>
                      <p>• <strong>Focus on feasibility:</strong> Ensure your solution can be developed within the hackathon timeframe</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "schedule" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-6 h-6 text-primary" />
                    Event Schedule
                  </CardTitle>
                  <CardDescription>
                    Timeline for Code of Honour 2.0
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                      <div className="w-3 h-3 bg-primary rounded-full"></div>
                      <div>
                        <h4 className="font-semibold">Problem Statement and Idea Submission Round</h4>
                        <p className="text-sm text-muted-foreground">Sep 25, 2025, 12:00 AM IST - Oct 01, 2025, 11:59 PM IST</p>
                        <p className="text-xs text-muted-foreground mt-1">Submission via Unstop</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                      <div className="w-3 h-3 bg-primary rounded-full"></div>
                      <div>
                        <h4 className="font-semibold">CTF Round</h4>
                        <p className="text-sm text-muted-foreground">Oct 02, 2025, 06:00 PM IST - Oct 02, 2025, 11:30 PM IST</p>
                        <p className="text-xs text-muted-foreground mt-1">Teams must independently solve challenges to capture flags</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                      <div className="w-3 h-3 bg-primary rounded-full"></div>
                      <div>
                        <h4 className="font-semibold">On-Campus Hackathon</h4>
                        <p className="text-sm text-muted-foreground">Oct 11, 2025, 08:30 AM IST</p>
                        <p className="text-xs text-muted-foreground mt-1">Top 36 teams invited for offline round</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "prizes" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="w-6 h-6 text-primary" />
                    Prizes & Recognition
                  </CardTitle>
                  <CardDescription>
                    Amazing rewards await the winners
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-primary/10 rounded-full mb-4">
                      <Trophy className="w-12 h-12 text-primary" />
                    </div>
                    <h3 className="text-3xl font-bold text-primary mb-2">Total Prize Pool</h3>
                    <p className="text-4xl font-bold text-foreground">₹50,000</p>
                    <p className="text-muted-foreground mt-2">Prizes worth ₹50,000</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="text-center border-2 border-yellow-200">
                      <CardContent className="pt-6">
                        <Trophy className="w-12 h-12 mx-auto mb-4 text-yellow-500" />
                        <h3 className="text-xl font-bold mb-2">Winner</h3>
                        <p className="text-2xl font-bold text-primary mb-2">Main Prize</p>
                        <p className="text-sm text-muted-foreground">Team with the most impactful solution</p>
                      </CardContent>
                    </Card>
                    
                    <Card className="text-center border-2 border-blue-200">
                      <CardContent className="pt-6">
                        <Trophy className="w-12 h-12 mx-auto mb-4 text-blue-500" />
                        <h3 className="text-xl font-bold mb-2">Recognition</h3>
                        <p className="text-2xl font-bold text-primary mb-2">Certificates</p>
                        <p className="text-sm text-muted-foreground">For all participants</p>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="mt-8 p-6 bg-muted/50 rounded-lg">
                    <h4 className="font-semibold mb-3">Event Types</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <Code className="w-8 h-8 mx-auto mb-2 text-primary" />
                        <p className="text-sm font-medium">Hackathon</p>
                      </div>
                      <div className="text-center">
                        <Code className="w-8 h-8 mx-auto mb-2 text-primary" />
                        <p className="text-sm font-medium">Coding Challenge</p>
                      </div>
                      <div className="text-center">
                        <Lightbulb className="w-8 h-8 mx-auto mb-2 text-primary" />
                        <p className="text-sm font-medium">Online Quiz</p>
                      </div>
                      <div className="text-center">
                        <Users className="w-8 h-8 mx-auto mb-2 text-primary" />
                        <p className="text-sm font-medium">Presentation</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "rules" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="w-6 h-6 text-primary" />
                    Rules & Guidelines
                  </CardTitle>
                  <CardDescription>
                    Important information for participants
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">General Rules</h3>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      <li>A team should comprise of a minimum of 3 and a maximum of 4 members</li>
                      <li>Any team found to involve themselves in any kind of malpractice/plagiarism (Including flag sharing with other teams) will be directly disqualified without any further questions</li>
                      <li>Participants should present their unique idea with a PPT presentation</li>
                      <li>Copying any ideas from other teams is strictly prohibited</li>
                      <li>Decisions taken by the judges are final. No further clarifications would be entertained</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Judging Criteria</h3>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      <li>Novelty</li>
                      <li>Creativity</li>
                      <li>Implementation</li>
                      <li>Scalability</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Guidelines to Submit the Idea</h3>
                    <div className="space-y-4">
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-semibold mb-2">1. Pick a Track</h4>
                        <p className="text-sm text-muted-foreground">Select one of the given tracks to focus your solution</p>
                      </div>
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-semibold mb-2">2. Define a Problem Statement</h4>
                        <p className="text-sm text-muted-foreground">Clearly frame a specific and impactful problem within the chosen track</p>
                      </div>
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-semibold mb-2">3. Choose a Tech Stack</h4>
                        <p className="text-sm text-muted-foreground">Identify the tools, frameworks, and technologies you will use to build your solution</p>
                      </div>
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <h4 className="font-semibold mb-2">4. Prepare a 4-Pager PPT Submission</h4>
                        <p className="text-sm text-muted-foreground">Summarize your track, problem statement, proposed solution, and tech stack in a concise presentation (maximum 4 slides)</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                    <h4 className="font-semibold mb-2 text-primary">Important Note</h4>
                    <p className="text-sm text-muted-foreground">
                      The submission portal will open on 25th September (on Unstop)
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "interest" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-6 h-6 text-primary" />
                    Interest Form
                  </CardTitle>
                  <CardDescription>
                    Express your interest in Code of Honour 2.0
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <InterestForm />
                </CardContent>
              </Card>
            )}

            {activeTab === "register" && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-6 h-6 text-primary" />
                    Registration
                  </CardTitle>
                  <CardDescription>
                    Join Code of Honour 2.0
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Main Registration Section */}
                  <div className="text-center">
                    <h3 className="text-2xl font-bold mb-3">Ready to Participate?</h3>
                    <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                      Join Code of Honour 2.0 and showcase your skills in defense-related technology!
                    </p>
                  </div>

                  {/* Key Information Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="p-6">
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Calendar className="w-5 h-5 text-primary" />
                          Important Dates
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0 space-y-3">
                        <div className="flex justify-between items-center py-2 border-b border-border/50">
                          <span className="text-sm font-medium">Registration Deadline</span>
                          <span className="text-sm text-muted-foreground">Oct 1, 2025</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-border/50">
                          <span className="text-sm font-medium">Submission Portal Opens</span>
                          <span className="text-sm text-muted-foreground">Sep 25, 2025</span>
                        </div>
                        <div className="flex justify-between items-center py-2">
                          <span className="text-sm font-medium">CTF Round</span>
                          <span className="text-sm text-muted-foreground">Oct 2, 2025</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="p-6">
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Users className="w-5 h-5 text-primary" />
                          Event Details
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-0 space-y-3">
                        <div className="flex justify-between items-center py-2 border-b border-border/50">
                          <span className="text-sm font-medium">Team Size</span>
                          <span className="text-sm text-muted-foreground">3-4 Members</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-border/50">
                          <span className="text-sm font-medium">Registration Fee</span>
                          <span className="text-sm text-muted-foreground">₹75 per person</span>
                        </div>
                        <div className="flex justify-between items-center py-2">
                          <span className="text-sm font-medium">Eligibility</span>
                          <span className="text-sm text-muted-foreground">Engineering Students</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Early Access Alert */}
                  <div className="p-6 bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 rounded-xl border-2 border-primary/20">
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-4">
                        <Lightbulb className="w-8 h-8 text-primary" />
                      </div>
                      <h4 className="text-xl font-bold text-primary mb-3">
                        🚀 Early Access Available Now!
                      </h4>
                      <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                        <strong>Problem statements are being released today!</strong> Start ideating and working on your solutions immediately.
                      </p>
                      <div className="flex flex-wrap justify-center gap-6 text-sm">
                        <div className="flex items-center gap-2 text-primary">
                          <div className="w-3 h-3 bg-primary rounded-full"></div>
                          <span className="font-medium">Start ideating now</span>
                        </div>
                        <div className="flex items-center gap-2 text-primary">
                          <div className="w-3 h-3 bg-primary rounded-full"></div>
                          <span className="font-medium">Get a head start</span>
                        </div>
                        <div className="flex items-center gap-2 text-primary">
                          <div className="w-3 h-3 bg-primary rounded-full"></div>
                          <span className="font-medium">More time to perfect</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Submission Requirements */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Code className="w-5 h-5 text-primary" />
                        Submission Requirements
                      </CardTitle>
                      <CardDescription>
                        What you need to prepare for the hackathon
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div className="p-4 bg-muted/50 rounded-lg">
                            <h4 className="font-semibold mb-2 flex items-center gap-2">
                              <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                                <span className="text-xs font-bold text-primary">1</span>
                              </div>
                              PPT Presentation
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              4-slide presentation outlining your track, problem statement, proposed solution, and tech stack
                            </p>
                          </div>
                          <div className="p-4 bg-muted/50 rounded-lg">
                            <h4 className="font-semibold mb-2 flex items-center gap-2">
                              <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                                <span className="text-xs font-bold text-primary">2</span>
                              </div>
                              CTF Participation
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              Participate in the Capture The Flag challenge on October 2nd, 2025
                            </p>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div className="p-4 bg-muted/50 rounded-lg">
                            <h4 className="font-semibold mb-2 flex items-center gap-2">
                              <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                                <span className="text-xs font-bold text-primary">3</span>
                              </div>
                              Unstop Registration
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              Register and pay ₹75 per person on the Unstop platform when it opens
                            </p>
                          </div>
                          <div className="p-4 bg-muted/50 rounded-lg">
                            <h4 className="font-semibold mb-2 flex items-center gap-2">
                              <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                                <span className="text-xs font-bold text-primary">4</span>
                              </div>
                              Team Formation
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              Form a team of 3-4 members with complementary skills
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <div className="border-t pt-6">
                    <h4 className="font-semibold mb-3">Important Dates & Deadlines</h4>
                    <div className="space-y-3 text-muted-foreground">
                      <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                        <span>Registration Deadline</span>
                        <span className="font-medium">01 Oct 25, 11:59 PM IST</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                        <span>CTF Round</span>
                        <span className="font-medium">02 Oct 25, 06:00 PM IST</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                        <span>On-Campus Hackathon</span>
                        <span className="font-medium">11 Oct 25, 08:30 AM IST</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border-t pt-6">
                    <h4 className="font-semibold mb-3">Organized By</h4>
                    <div className="space-y-2 text-muted-foreground">
                      <p>Team Shunya - Official Mathematics Club of PES University</p>
                      <p>Team Samarpana - Student run initiative for martyr families</p>
                      <p>Follow us on social media for updates</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Hackathon;
