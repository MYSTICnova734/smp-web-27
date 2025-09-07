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
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Toggle this flag to open/close recruitments
const RECRUITMENTS_OPEN = false;

// Define the form interface directly in this file
interface RecruitmentForm {
  name: string;
  srn: string;
  contact_no: string;
  email: string;
  department: string;
  year_semester: string;
  is_hostellite: string;
  domain_preference_1: string;
  domain_preference_2: string;
  domain_knowledge: string;
  domain_experience: string;
  experience_details?: string;
  
  // Design domain specific fields
  design_club_experience?: string;
  design_hours_per_day?: string;
  design_software_photoshop?: boolean;
  design_software_illustrator?: boolean;
  design_software_procreate?: boolean;
  design_software_figma?: boolean;
  design_software_other?: string;
  design_time_pressure?: string;
  design_group_coordination?: string;
  
  // Operations domain specific fields
  operations_offering?: string;
  operations_previous_experience?: string;
  operations_residence_distance?: string;
  
  // Videography & Video Editing domain specific fields
  videography_subdomain?: string;
  
  // Hospitality domain specific fields
  hospitality_vehicle?: string;
}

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
  is_hostellite: z.string().min(1, "Please select yes or no"),
  domain_preference_1: z.string().min(1, "Please select your first domain preference"),
  domain_preference_2: z.string().optional(), // Making second preference optional
  domain_knowledge: z.string().min(1, "Please describe your domain knowledge"),
  domain_experience: z.string().min(1, "Please select yes or no"),
  experience_details: z.string().optional(),
  
  // Design domain specific questions
  design_club_experience: z.string().optional(),
  design_hours_per_day: z.string().optional(),
  design_software_photoshop: z.boolean().optional(),
  design_software_illustrator: z.boolean().optional(),
  design_software_procreate: z.boolean().optional(),
  design_software_figma: z.boolean().optional(),
  design_software_other: z.string().optional(),
  design_time_pressure: z.string().optional(),
  design_group_coordination: z.string().optional(),
  
  // Operations domain specific questions
  operations_offering: z.string().optional(),
  operations_previous_experience: z.string().optional(),
  operations_residence_distance: z.string().optional(),
  
  // Videography & Video Editing domain specific questions
  videography_subdomain: z.string().optional(),
  
  // Hospitality domain specific questions
  hospitality_vehicle: z.string().optional(),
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
).refine(
  (data) => {
    // Only compare if second preference is provided
    if (data.domain_preference_2 && data.domain_preference_2.trim() !== "") {
      return data.domain_preference_1 !== data.domain_preference_2;
    }
    return true;
  },
  {
    message: "First and second preferences must be different",
    path: ["domain_preference_2"]
  }
).refine(
  (data) => {
    // Validate Design domain fields if Design is selected as first preference
    if (data.domain_preference_1 === "Design") {
      if (!data.design_club_experience) return false;
      if (!data.design_hours_per_day) return false;
      if (!data.design_time_pressure) return false;
      if (!data.design_group_coordination) return false;
    }
    
    // Validate Operations domain fields if Operations is selected as first preference
    if (data.domain_preference_1 === "Operations") {
      if (!data.operations_offering) return false;
      if (!data.operations_previous_experience) return false;
      if (!data.operations_residence_distance) return false;
    }
    
    // Validate Videography & Video Editing domain fields
    if (data.domain_preference_1 === "Videography & Video Editing") {
      if (!data.videography_subdomain) return false;
    }
    
    // Validate Hospitality domain fields
    if (data.domain_preference_1 === "Hospitality") {
      if (!data.hospitality_vehicle) return false;
    }
    
    return true;
  },
  {
    message: "Please complete all required fields for your selected domain",
    path: ["domain_preference_1"]
  }
);

const domains = [
  "Army Permissions",
  "Disco",
  //"Event Management",
  "Sponsorship",
  "Videography & Photography",
  "Video Editing",
  "Creatives",
  "Logistics",
  "Operations",
  "Content",
  "Stage & Infra",
  "Public Relations",
  "Hospitality",
  "Design",
];

// Add this function before the Recruitments component
const formatSubmissionData = (data: RecruitmentForm) => {
  // Base data structure matching your database schema
  return {
    // Basic Information
    name: data.name,
    srn: data.srn,
    contact_no: data.contact_no,
    email: data.email,
    department: data.department,
    year_semester: data.year_semester,
    is_hostellite: data.is_hostellite,

    // Domain Preferences
    domain_preference_1: data.domain_preference_1,
    domain_preference_2: data.domain_preference_2 || null,
    domain_knowledge: data.domain_knowledge,
    domain_experience: data.domain_experience,
    experience_details: data.experience_details || null,

    // Design Domain Fields
    design_club_experience: data.design_club_experience || null,
    design_hours_per_day: data.design_hours_per_day || null,
    design_software_photoshop: data.design_software_photoshop || false,
    design_software_illustrator: data.design_software_illustrator || false,
    design_software_procreate: data.design_software_procreate || false,
    design_software_figma: data.design_software_figma || false,
    design_software_other: data.design_software_other || null,
    design_time_pressure: data.design_time_pressure || null,
    design_group_coordination: data.design_group_coordination || null,

    // Operations Domain Fields
    operations_offering: data.operations_offering || null,
    operations_previous_experience: data.operations_previous_experience || null,
    operations_residence_distance: data.operations_residence_distance || null,

    // Videography Domain Fields
    videography_subdomain: data.videography_subdomain || null,

    // Hospitality Domain Fields
    hospitality_vehicle: data.hospitality_vehicle || null,

    // Second Preference Fields
    domain_knowledge_2: data.domain_knowledge_2 || null,
    domain_experience_2: data.domain_experience_2 || null,
    experience_details_2: data.experience_details_2 || null,
    design_software_2: data.design_software_2 || null,
    design_skill_2: data.design_skill_2 || null,
    design_portfolio_2: data.design_portfolio_2 || null,
    operations_offering_2: data.operations_offering_2 || null,
    operations_previous_experience_2: data.operations_previous_experience_2 || null,
    operations_residence_distance_2: data.operations_residence_distance_2 || null,
    videography_subdomain_2: data.videography_subdomain_2 || null,
    hospitality_vehicle_2: data.hospitality_vehicle_2 || null,
    army_contacts: data.army_contacts || null,
    army_contacts_2: data.army_contacts_2 || null,
  };
};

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
      is_hostellite: "",
      domain_preference_1: "",
      domain_preference_2: "",
      domain_knowledge: "",
      domain_experience: "No",
      experience_details: "",
      // Design domain specific fields
      design_club_experience: "",
      design_hours_per_day: "",
      design_software_photoshop: false,
      design_software_illustrator: false,
      design_software_procreate: false,
      design_software_figma: false,
      design_software_other: "",
      design_time_pressure: "",
      design_group_coordination: "",
      // Operations domain specific fields
      operations_offering: "",
      operations_previous_experience: "",
      operations_residence_distance: "",
      // Videography & Video Editing domain specific fields
      videography_subdomain: "",
      // Hospitality domain specific fields
      hospitality_vehicle: "",
    },
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data: RecruitmentForm) => {
    setIsSubmitting(true);
    console.log("Form data:", data); // Debug log

    try {
      const formattedData = formatSubmissionData(data);
      console.log("Formatted data:", formattedData); // Debug log

      const { error } = await supabase
        .from('recruitments')
        .insert([formattedData]);

      if (error) {
        console.error("Submission error:", error);
        throw error;
      }

      toast({
        title: "Application Submitted Successfully!",
        description: "Thank you for applying. We'll review your application soon.",
        variant: "default"
      });
      
      form.reset();
    } catch (error: any) {
      console.error('Error:', error);
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: error.message || "There was an error submitting your application. Please try again.",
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
                Recruitments 2025 {RECRUITMENTS_OPEN ? "" : "— Closed"}
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {RECRUITMENTS_OPEN
                ? (
                  <>Join us in creating unforgettable experiences at Samarpana. We're looking for passionate individuals to be part of our journey.</>
                )
                : (
                  <>Recruitments are currently closed. Thank you for your interest! Fllow our socials for updates.</>
                )}
            </p>
          </div>

          <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-xl hover:bg-white/98 transition-all duration-500">
            {RECRUITMENTS_OPEN ? (
              <>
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
                        <FormLabel>SRN/PRN <span className="text-destructive">*</span></FormLabel>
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
                    name="is_hostellite"
                    render={({ field }) => (
                      <FormItem className="space-y-2 pb-4">
                        <FormLabel className="text-base font-medium">
                          Are you a hostellite? <span className="text-destructive">*</span>
                        </FormLabel>
                        <div className="flex items-center gap-8">
                          <div className="flex items-center gap-2">
                            <input
                              type="radio"
                              id="hostellite-yes"
                              value="Yes"
                              checked={field.value === "Yes"}
                              onChange={() => field.onChange("Yes")}
                              className="w-4 h-4 text-primary"
                            />
                            <label htmlFor="hostellite-yes" className="cursor-pointer">Yes</label>
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="radio"
                              id="hostellite-no"
                              value="No"
                              checked={field.value === "No"}
                              onChange={() => field.onChange("No")}
                              className="w-4 h-4 text-primary"
                            />
                            <label htmlFor="hostellite-no" className="cursor-pointer">No</label>
                          </div>
                        </div>
                        <FormMessage className="text-sm" />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                      control={form.control}
                      name="domain_preference_1"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-medium">
                            Preference 1 <span className="text-destructive">*</span>
                          </FormLabel>
                          <Select 
                            onValueChange={field.onChange} 
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className="h-12 bg-white/50 backdrop-blur-sm border-muted-foreground/20 
                                transition-all duration-200 focus:ring-2 focus:ring-primary/20 focus:border-primary">
                                <SelectValue placeholder="Select your first preference" />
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
                      name="domain_preference_2"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-medium">
                            Preference 2 <span className="text-muted-foreground">(optional)</span>
                          </FormLabel>
                          <Select 
                            onValueChange={field.onChange} 
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className="h-12 bg-white/50 backdrop-blur-sm border-muted-foreground/20 
                                transition-all duration-200 focus:ring-2 focus:ring-primary/20 focus:border-primary">
                                <SelectValue placeholder="Select your second preference" />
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
                  </div>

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

                  {/* Domain-specific questions based on preferences */}
                  {form.watch("domain_preference_1") && (
                    <div className="border-t border-muted-foreground/10 pt-8 mt-8">
                      <h3 className="text-xl font-playfair mb-6">Domain-Specific Questions</h3>
                      <p className="text-muted-foreground mb-6">
                        Please answer these questions specific to your domain preferences
                      </p>
                      
                      {/* Design Domain Specific Questions */}
                      {form.watch("domain_preference_1") === "Design" && (
                        <div className="space-y-8">
                          <div className="space-y-4">
                            <h4 className="font-medium">Are you or have you been a part of any other club or college event?</h4>
                            <div className="flex items-center gap-8">
                              <div className="flex items-center gap-2">
                                <input
                                  type="radio"
                                  id="design-club-yes"
                                  name="design_club_experience"
                                  value="Yes"
                                  checked={form.watch("design_club_experience") === "Yes"}
                                  onChange={() => form.setValue("design_club_experience", "Yes")}
                                  className="w-4 h-4 text-primary"
                                />
                                <label htmlFor="design-club-yes" className="cursor-pointer">Yes</label>
                              </div>
                              <div className="flex items-center gap-2">
                                <input
                                  type="radio"
                                  id="design-club-no"
                                  name="design_club_experience"
                                  value="No"
                                  checked={form.watch("design_club_experience") === "No"}
                                  onChange={() => form.setValue("design_club_experience", "No")}
                                  className="w-4 h-4 text-primary"
                                />
                                <label htmlFor="design-club-no" className="cursor-pointer">No</label>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-medium">How many hours will you be able to spend on Samarpana per day?</h4>
                            <div className="flex flex-wrap items-center gap-8">
                              <div className="flex items-center gap-2">
                                <input
                                  type="radio"
                                  id="design-hours-1"
                                  name="design_hours_per_day"
                                  value="1 hour"
                                  checked={form.watch("design_hours_per_day") === "1 hour"}
                                  onChange={() => form.setValue("design_hours_per_day", "1 hour")}
                                  className="w-4 h-4 text-primary"
                                />
                                <label htmlFor="design-hours-1" className="cursor-pointer">1 hour</label>
                              </div>
                              <div className="flex items-center gap-2">
                                <input
                                  type="radio"
                                  id="design-hours-2"
                                  name="design_hours_per_day"
                                  value="2 hours"
                                  checked={form.watch("design_hours_per_day") === "2 hours"}
                                  onChange={() => form.setValue("design_hours_per_day", "2 hours")}
                                  className="w-4 h-4 text-primary"
                                />
                                <label htmlFor="design-hours-2" className="cursor-pointer">2 hours</label>
                              </div>
                              <div className="flex items-center gap-2">
                                <input
                                  type="radio"
                                  id="design-hours-2plus"
                                  name="design_hours_per_day"
                                  value="2+ hours"
                                  checked={form.watch("design_hours_per_day") === "2+ hours"}
                                  onChange={() => form.setValue("design_hours_per_day", "2+ hours")}
                                  className="w-4 h-4 text-primary"
                                />
                                <label htmlFor="design-hours-2plus" className="cursor-pointer">2+ hours</label>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-medium">What software do you know?</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  id="design-software-photoshop"
                                  name="design_software_photoshop"
                                  checked={form.watch("design_software_photoshop")}
                                  onChange={() => form.setValue("design_software_photoshop", !form.watch("design_software_photoshop"))}
                                  className="w-4 h-4 text-primary"
                                />
                                <label htmlFor="design-software-photoshop" className="cursor-pointer">Photoshop</label>
                              </div>
                              <div className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  id="design-software-illustrator"
                                  name="design_software_illustrator"
                                  checked={form.watch("design_software_illustrator")}
                                  onChange={() => form.setValue("design_software_illustrator", !form.watch("design_software_illustrator"))}
                                  className="w-4 h-4 text-primary"
                                />
                                <label htmlFor="design-software-illustrator" className="cursor-pointer">Illustrator</label>
                              </div>
                              <div className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  id="design-software-procreate"
                                  name="design_software_procreate"
                                  checked={form.watch("design_software_procreate")}
                                  onChange={() => form.setValue("design_software_procreate", !form.watch("design_software_procreate"))}
                                  className="w-4 h-4 text-primary"
                                />
                                <label htmlFor="design-software-procreate" className="cursor-pointer">Procreate</label>
                              </div>
                              <div className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  id="design-software-figma"
                                  name="design_software_figma"
                                  checked={form.watch("design_software_figma")}
                                  onChange={() => form.setValue("design_software_figma", !form.watch("design_software_figma"))}
                                  className="w-4 h-4 text-primary"
                                />
                                <label htmlFor="design-software-figma" className="cursor-pointer">Figma</label>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-medium">If you were put under a time crunch and asked to give us deliverables in a hurry, would you be able to handle the pressure?</h4>
                            <div className="flex items-center gap-8">
                              <div className="flex items-center gap-2">
                                <input
                                  type="radio"
                                  id="design-pressure-yes"
                                  name="design_time_pressure"
                                  value="Yes"
                                  checked={form.watch("design_time_pressure") === "Yes"}
                                  onChange={() => form.setValue("design_time_pressure", "Yes")}
                                  className="w-4 h-4 text-primary"
                                />
                                <label htmlFor="design-pressure-yes" className="cursor-pointer">Yes</label>
                              </div>
                              <div className="flex items-center gap-2">
                                <input
                                  type="radio"
                                  id="design-pressure-no"
                                  name="design_time_pressure"
                                  value="No"
                                  checked={form.watch("design_time_pressure") === "No"}
                                  onChange={() => form.setValue("design_time_pressure", "No")}
                                  className="w-4 h-4 text-primary"
                                />
                                <label htmlFor="design-pressure-no" className="cursor-pointer">No</label>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-medium">How well do you think you cope with group activities and coordination in general while working on something collectively?</h4>
                            <Textarea 
                              placeholder="Describe your experience with group coordination"
                              className="min-h-[120px] resize-none bg-white/50 backdrop-blur-sm border-muted-foreground/20"
                              value={form.watch("design_group_coordination") || ""}
                              onChange={(e) => form.setValue("design_group_coordination", e.target.value)}
                            />
                          </div>
                        </div>
                      )}
                      
                      {/* No specific questions for Disco domain */}
                      {form.watch("domain_preference_1") === "Disco" && (
                        <div className="space-y-4">
                          <p>There are no specific additional questions for the Disco domain.</p>
                        </div>
                      )}
                      
                      {/* Operations domain specific questions */}
                      {form.watch("domain_preference_1") === "Operations" && (
                        <div className="space-y-8">
                          <div className="space-y-4">
                            <h4 className="font-medium">What can you offer to Operations domain?</h4>
                            <Textarea 
                              placeholder="Describe what skills and qualities you can bring to the Operations domain"
                              className="min-h-[120px] resize-none bg-white/50 backdrop-blur-sm border-muted-foreground/20"
                              value={form.watch("operations_offering") || ""}
                              onChange={(e) => form.setValue("operations_offering", e.target.value)}
                            />
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-medium">Have you been a part of operations domain before?</h4>
                            <Textarea 
                              placeholder="Describe your previous experience in operations, if any"
                              className="min-h-[120px] resize-none bg-white/50 backdrop-blur-sm border-muted-foreground/20"
                              value={form.watch("operations_previous_experience") || ""}
                              onChange={(e) => form.setValue("operations_previous_experience", e.target.value)}
                            />
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-medium">How far away from college do you reside?</h4>
                            <Textarea 
                              placeholder="Describe your residence location and distance from college"
                              className="min-h-[120px] resize-none bg-white/50 backdrop-blur-sm border-muted-foreground/20"
                              value={form.watch("operations_residence_distance") || ""}
                              onChange={(e) => form.setValue("operations_residence_distance", e.target.value)}
                            />
                          </div>

                        </div>
                      )}
                      
                      {/* Videography & Video Editing domain specific questions */}
                      {form.watch("domain_preference_1") === "Videography & Video Editing" && (
                        <div className="space-y-8">
                          <div className="space-y-4">
                            <h4 className="font-medium">What sub-domain of media do you want to be a part of? (content writing/videography/video editing/photography)</h4>
                            <Textarea 
                              placeholder="Specify your preferred sub-domain and explain why"
                              className="min-h-[120px] resize-none bg-white/50 backdrop-blur-sm border-muted-foreground/20"
                              value={form.watch("videography_subdomain") || ""}
                              onChange={(e) => form.setValue("videography_subdomain", e.target.value)}
                            />
                          </div>
                        </div>
                      )}
                      
                      {/* Hospitality domain specific questions */}
                      {form.watch("domain_preference_1") === "Hospitality" && (
                        <div className="space-y-8">
                          <div className="space-y-4">
                            <h4 className="font-medium">Do you have a two-wheeler or a four-wheeler?</h4>
                            <Textarea 
                              placeholder="Provide details about any vehicle you have access to"
                              className="min-h-[120px] resize-none bg-white/50 backdrop-blur-sm border-muted-foreground/20"
                              value={form.watch("hospitality_vehicle") || ""}
                              onChange={(e) => form.setValue("hospitality_vehicle", e.target.value)}
                            />
                          </div>
                        </div>
                      )}
                      
                      {/* Army Permissions: Additional Question */}
                      {form.watch("domain_preference_1") === "Army Permissions" && (
                        <div className="space-y-4">
                          <FormField
                            control={form.control}
                            name="army_contacts"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Do you have contacts of army officers? If yes, how many and what are the ranks of the officers?</FormLabel>
                                <FormControl>
                                  <Textarea 
                                    placeholder="Provide details about the number of contacts and their ranks"
                                    className="min-h-[120px] resize-none"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      )}
                      
                      {/* Placeholder for other domains */}
                      {!["Design", "Disco", "Operations", "Videography & Video Editing", "Hospitality"].includes(form.watch("domain_preference_1")) && form.watch("domain_preference_1") && (
                        <div className="space-y-4">
                          <p>Domain-specific questions will appear here based on your selection.</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Preference 2: What do you know about this domain? */}
                  {form.watch("domain_preference_2") && (
                    <FormField
                      control={form.control}
                      name="domain_knowledge_2"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>What do you know about this domain? (Second Preference) <span className="text-destructive">*</span></FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Describe your knowledge of this domain (Second Preference)"
                              className="min-h-[120px] resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  {/* Preference 2: Do you have any experience in this domain? */}
                  {form.watch("domain_preference_2") && (
                    <FormField
                      control={form.control}
                      name="domain_experience_2"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Do you have any experience in this domain? (Second Preference) <span className="text-destructive">*</span></FormLabel>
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
                  )}

                  {/* Preference 2: Describe your experience if "Yes" */}
                  {form.watch("domain_experience_2") === "Yes" && (
                    <FormField
                      control={form.control}
                      name="experience_details_2"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Please describe your experience (Second Preference)</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about your experience in this domain (Second Preference)"
                              className="min-h-[120px] resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  {/* Domain-Specific Questions for Preference 2 */}
                  {form.watch("domain_preference_2") && (
                    <div className="border-t border-muted-foreground/10 pt-8 mt-8">
                      <h3 className="text-xl font-playfair mb-6">Domain-Specific Questions (Second Preference)</h3>
                      <p className="text-muted-foreground mb-6">
                        Please answer these questions specific to your second domain preference
                      </p>

                      {/* Design Domain Specific Questions */}
                      {form.watch("domain_preference_2") === "Design" && (
                        <div className="space-y-8">
                          <div className="space-y-4">
                            <h4 className="font-medium">What software tools do you use for design? (Second Preference)</h4>
                            <Textarea 
                              placeholder="List the design software and tools you're proficient with (e.g., Photoshop, Illustrator, Figma, Canva, etc.)"
                              className="min-h-[120px] resize-none bg-white/50 backdrop-blur-sm border-muted-foreground/20"
                              value={form.watch("design_software_2") || ""}
                              onChange={(e) => form.setValue("design_software_2", e.target.value)}
                            />
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-medium">What is your strongest design skill? (Second Preference)</h4>
                            <Textarea 
                              placeholder="Describe your strongest design capability (e.g., logo design, social media graphics, UI/UX, branding, etc.)"
                              className="min-h-[120px] resize-none bg-white/50 backdrop-blur-sm border-muted-foreground/20"
                              value={form.watch("design_skill_2") || ""}
                              onChange={(e) => form.setValue("design_skill_2", e.target.value)}
                            />
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-medium">Do you have a portfolio? If yes, share the link. (Second Preference)</h4>
                            <Textarea 
                              placeholder="Share links to your portfolio, Behance, Dribbble, or examples of your work"
                              className="min-h-[120px] resize-none bg-white/50 backdrop-blur-sm border-muted-foreground/20"
                              value={form.watch("design_portfolio_2") || ""}
                              onChange={(e) => form.setValue("design_portfolio_2", e.target.value)}
                            />
                          </div>
                        </div>
                      )}

                      {/* Operations domain specific questions */}
                      {form.watch("domain_preference_2") === "Operations" && (
                        <div className="space-y-8">
                          <div className="space-y-4">
                            <h4 className="font-medium">What can you offer to Operations domain? (Second Preference)</h4>
                            <Textarea 
                              placeholder="Describe what skills and qualities you can bring to the Operations domain (Second Preference)"
                              className="min-h-[120px] resize-none bg-white/50 backdrop-blur-sm border-muted-foreground/20"
                              value={form.watch("operations_offering_2") || ""}
                              onChange={(e) => form.setValue("operations_offering_2", e.target.value)}
                            />
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-medium">Have you been a part of operations domain before? (Second Preference)</h4>
                            <Textarea 
                              placeholder="Describe your previous experience in operations, if any (Second Preference)"
                              className="min-h-[120px] resize-none bg-white/50 backdrop-blur-sm border-muted-foreground/20"
                              value={form.watch("operations_previous_experience_2") || ""}
                              onChange={(e) => form.setValue("operations_previous_experience_2", e.target.value)}
                            />
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-medium">How far away from college do you reside? (Second Preference)</h4>
                            <Textarea 
                              placeholder="Describe your residence location and distance from college (Second Preference)"
                              className="min-h-[120px] resize-none bg-white/50 backdrop-blur-sm border-muted-foreground/20"
                              value={form.watch("operations_residence_distance_2") || ""}
                              onChange={(e) => form.setValue("operations_residence_distance_2", e.target.value)}
                            />
                          </div>
                        </div>
                      )}
                      
                      {/* Videography & Video Editing domain specific questions */}
                      {form.watch("domain_preference_2") === "Videography & Video Editing" && (
                        <div className="space-y-8">
                          <div className="space-y-4">
                            <h4 className="font-medium">What sub-domain of media do you want to be a part of? (content writing/videography/video editing/photography) (Second Preference)</h4>
                            <Textarea 
                              placeholder="Specify your preferred sub-domain and explain why (Second Preference)"
                              className="min-h-[120px] resize-none bg-white/50 backdrop-blur-sm border-muted-foreground/20"
                              value={form.watch("videography_subdomain_2") || ""}
                              onChange={(e) => form.setValue("videography_subdomain_2", e.target.value)}
                            />
                          </div>
                        </div>
                      )}
                      
                      {/* Hospitality domain specific questions */}
                      {form.watch("domain_preference_2") === "Hospitality" && (
                        <div className="space-y-8">
                          <div className="space-y-4">
                            <h4 className="font-medium">Do you have a two-wheeler or a four-wheeler? (Second Preference)</h4>
                            <Textarea 
                              placeholder="Provide details about any vehicle you have access to (Second Preference)"
                              className="min-h-[120px] resize-none bg-white/50 backdrop-blur-sm border-muted-foreground/20"
                              value={form.watch("hospitality_vehicle_2") || ""}
                              onChange={(e) => form.setValue("hospitality_vehicle_2", e.target.value)}
                            />
                          </div>
                        </div>
                      )}
                      
                      {/* Army Permissions: Additional Question */}
                      {form.watch("domain_preference_2") === "Army Permissions" && (
                        <div className="space-y-4">
                          <FormField
                            control={form.control}
                            name="army_contacts_2"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Do you have contacts of army officers? If yes, how many and what are the ranks of the officers? (Second Preference)</FormLabel>
                                <FormControl>
                                  <Textarea 
                                    placeholder="Provide details about the number of contacts and their ranks (Second Preference)"
                                    className="min-h-[120px] resize-none"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      )}
                      
                      {/* Placeholder for other domains */}
                      {!["Design", "Disco", "Operations", "Videography & Video Editing", "Hospitality"].includes(form.watch("domain_preference_2")) && form.watch("domain_preference_2") && (
                        <div className="space-y-4">
                          <p>Domain-specific questions will appear here based on your selection.</p>
                        </div>
                      )}
                    </div>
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
              </>
            ) : (
              <>
                
                <CardContent className="pt-8">
                  <div className="text-center space-y-6">
                    <p className="text-muted-foreground">
                      Follow us on Instagram for announcements and update! :))
                    </p>
                    <a
                      href="https://www.instagram.com/samarpana.india" 
                      target="_blank" 
                      rel="noreferrer"
                      className="inline-flex items-center justify-center px-6 h-12 rounded-md bg-primary text-white hover:opacity-90 transition"
                    >
                      Visit our Instagram
                    </a>
                  </div>
                </CardContent>
              </>
            )}
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Recruitments;