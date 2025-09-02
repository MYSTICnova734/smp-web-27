import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/lib/supabase";
import type { RecruitmentForm } from "@/types/recruitment";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Validation schema
const formSchema = z.object({
  name: z.string()
    .min(3, "Name must be at least 3 characters")
    .regex(/^[A-Za-z\s]+$/, "Name should only contain letters and spaces"),
  srn: z.string().min(1, "SRN is required"),
  contact_no: z.string()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number"),
  email: z.string()
    .email("Please enter a valid email address"),
  department: z.string().min(1, "Department is required"),
  year_semester: z.string()
    .refine((val: string) => {
      const num = parseInt(val);
      return num >= 1 && num <= 8;
    }, "Please enter a semester between 1-8"),
  domain: z.string().min(1, "Please select a domain"),
  domain_reason: z.string().min(1, "Please explain why you chose this domain"),
  domain_knowledge: z.string().min(1, "Please describe your domain knowledge"),
  domain_experience: z.string().min(1, "Please select yes or no"),
  experience_details: z.string().optional()
}).refine(
  (data) => {
    if (data.domain_experience === "Yes") {
      return !!data.experience_details;
    }
    return true;
  },
  {
    message: "Please provide details about your experience",
    path: ["experience_details"]
  }
);

const domains = [
  "Army Permissions",
  "Event Management",
  "Sponsorship",
  "Videography & Video Editing",
  "Creatives",
  "Logistics",
  "Operations",
  "Content",
  "Stage & Infra",
  "Public Relations",
  "Hospitality",
  "Disco",
  "Design",
];

const Recruitments = () => {
  console.log("Recruitment component rendered");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<RecruitmentForm>({
    defaultValues: {
      name: "",
      srn: "",
      contact_no: "",
      email: "",
      department: "",
      year_semester: "",
      domain: "",
      domain_reason: "",
      domain_knowledge: "",
      domain_experience: "No",
      experience_details: "",
    },
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data: RecruitmentForm) => {
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase
        .from('recruitments')
        .insert([data]);

      if (error) throw error;

      toast({
        title: "Application Submitted!",
        description: "Thank you for applying. We'll review your application soon.",
      });
      
      form.reset();
    } catch (error) {
      console.error('Error:', error);
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "There was an error submitting your application. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[rgba(255,153,51,0.3)] via-[rgba(255,255,255,0.1)] to-[rgba(19,136,8,0.3)] animate-gradient bg-[size:400%_400%]">
      <Header />
      
      <main className="container mx-auto px-4 py-28 md:py-32 relative">
        {/* Background decorative elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-playfair font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Recruitments 2025
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Join us in creating unforgettable experiences at Samarpana. 
              We're looking for passionate individuals to be part of our journey.
            </p>
          </div>

          <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-xl hover:bg-white/98 transition-all duration-500">
            <CardHeader className="space-y-2 border-b pb-8 text-center">
              <CardTitle className="text-2xl md:text-3xl font-playfair">Application Form</CardTitle>
              <CardDescription className="text-base text-muted-foreground/90">
                Fill out the details below to apply for a position in our team.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem className="transition-all duration-200">
                        <FormLabel className="text-base font-medium">
                          Full Name <span className="text-destructive">*</span>
                        </FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Your full name" 
                            {...field} 
                            className="h-12 bg-white/50 backdrop-blur-sm border-muted-foreground/20 
                              transition-all duration-200 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                          />
                        </FormControl>
                        <FormMessage className="text-sm" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="srn"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>SRN <span className="text-destructive">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="Your SRN" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="contact_no"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Contact Number <span className="text-destructive">*</span></FormLabel>
                          <FormControl>
                            <Input 
                              type="tel" 
                              placeholder="9876543210"
                              {...field}
                              onChange={(e) => {
                                const value = e.target.value.replace(/[^\d]/g, '');
                                field.onChange(value);
                              }}
                              maxLength={10}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="your.email@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="department"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Department <span className="text-destructive">*</span></FormLabel>
                          <FormControl>
                            <Input placeholder="Your department" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="year_semester"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Semester <span className="text-destructive">*</span></FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Current semester" 
                              {...field}
                              type="number"
                              min="1"
                              max="8"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="domain"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-medium">
                          Domain to Apply <span className="text-destructive">*</span>
                        </FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="h-12 bg-white/50 backdrop-blur-sm border-muted-foreground/20 
                              transition-all duration-200 focus:ring-2 focus:ring-primary/20 focus:border-primary">
                              <SelectValue placeholder="Select a domain" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="max-h-[300px] bg-white/95 backdrop-blur-xl">
                            {domains.map((domain) => (
                              <SelectItem 
                                key={domain} 
                                value={domain}
                                className="hover:bg-primary/5 cursor-pointer transition-colors"
                              >
                                {domain}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage className="text-sm" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="domain_reason"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-base font-medium">
                          Why this domain? <span className="text-destructive">*</span>
                        </FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us why you're interested in this domain"
                            className="min-h-[150px] bg-white/50 backdrop-blur-sm border-muted-foreground/20 
                              resize-none transition-all duration-200 focus:ring-2 focus:ring-primary/20 
                              focus:border-primary"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-sm" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="domain_knowledge"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>What do you know about this domain? <span className="text-destructive">*</span></FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Describe your knowledge of this domain"
                            className="min-h-[120px] resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="domain_experience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Do you have any experience in this domain? <span className="text-destructive">*</span></FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select yes/no" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Yes">Yes</SelectItem>
                            <SelectItem value="No">No</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {form.watch("domain_experience") === "Yes" && (
                    <FormField
                      control={form.control}
                      name="experience_details"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Please describe your experience</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about your experience in this domain"
                              className="min-h-[120px] resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <Button 
                    type="submit" 
                    className="w-full h-12 text-base font-medium 
                      bg-gradient-to-r from-primary to-primary/90 
                      hover:opacity-90 transition-all duration-200
                      shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30
                      disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="animate-spin">◌</span>
                        Submitting...
                      </span>
                    ) : (
                      "Submit Application"
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Recruitments;