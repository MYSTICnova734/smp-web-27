import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { hackathonService } from "@/services/hackathonService";
import { HackathonInterestForm } from "@/types/hackathon";
import { Loader2, CheckCircle } from "lucide-react";

const InterestForm = () => {
  const [formData, setFormData] = useState<HackathonInterestForm>({
    name: "",
    college: "",
    studentId: "",
    phoneNumber: "",
    email: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = (): boolean => {
    if (!formData.name.trim()) {
      toast({
        title: "Validation Error",
        description: "Name is required",
        variant: "destructive",
      });
      return false;
    }
    if (!formData.college.trim()) {
      toast({
        title: "Validation Error",
        description: "College is required",
        variant: "destructive",
      });
      return false;
    }
    if (!formData.studentId.trim()) {
      toast({
        title: "Validation Error",
        description: "Student ID is required",
        variant: "destructive",
      });
      return false;
    }
    if (!formData.phoneNumber.trim()) {
      toast({
        title: "Validation Error",
        description: "Phone number is required",
        variant: "destructive",
      });
      return false;
    }
    if (!formData.email.trim()) {
      toast({
        title: "Validation Error",
        description: "Email is required",
        variant: "destructive",
      });
      return false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Validation Error",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return false;
    }

    // Phone number validation (basic)
    const phoneRegex = /^[0-9+\-\s()]{10,}$/;
    if (!phoneRegex.test(formData.phoneNumber)) {
      toast({
        title: "Validation Error",
        description: "Please enter a valid phone number",
        variant: "destructive",
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const { data, error } = await hackathonService.submitInterest(formData);

      if (error) {
        console.error('Error submitting form:', error);
        
        // Handle specific error cases
        if (error.code === '23505') {
          if (error.message.includes('email')) {
            toast({
              title: "Email Already Exists",
              description: "This email address has already been registered. Please use a different email.",
              variant: "destructive",
            });
          } else if (error.message.includes('student_id')) {
            toast({
              title: "Student ID Already Exists",
              description: "This student ID has already been registered. Please use a different student ID.",
              variant: "destructive",
            });
          } else {
            toast({
              title: "Duplicate Entry",
              description: "You have already submitted your interest. Please check your email for updates.",
              variant: "destructive",
            });
          }
        } else {
          toast({
            title: "Submission Error",
            description: "Failed to submit interest form. Please try again.",
            variant: "destructive",
          });
        }
        return;
      }

      setIsSubmitted(true);
      toast({
        title: "Success!",
        description: "Your interest has been recorded. We'll keep you updated!",
      });

      // Reset form
      setFormData({
        name: "",
        college: "",
        studentId: "",
        phoneNumber: "",
        email: "",
      });

    } catch (error) {
      console.error('Unexpected error:', error);
      toast({
        title: "Submission Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <Card className="text-center">
        <CardContent className="pt-6">
          <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-500" />
          <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
          <p className="text-muted-foreground mb-4">
            Your interest in Code of Honour 2.0 has been recorded successfully.
          </p>
          <p className="text-sm text-muted-foreground">
            We'll keep you updated with the latest information about the hackathon.
          </p>
          <Button 
            onClick={() => setIsSubmitted(false)}
            variant="outline" 
            className="mt-4"
          >
            Submit Another Response
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter your full name"
            required
            disabled={isSubmitting}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="college">College *</Label>
          <Input
            id="college"
            name="college"
            type="text"
            value={formData.college}
            onChange={handleInputChange}
            placeholder="Enter your college name"
            required
            disabled={isSubmitting}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="studentId">Unique Student ID *</Label>
          <Input
            id="studentId"
            name="studentId"
            type="text"
            value={formData.studentId}
            onChange={handleInputChange}
            placeholder="Enter your student ID"
            required
            disabled={isSubmitting}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phoneNumber">Phone Number *</Label>
          <Input
            id="phoneNumber"
            name="phoneNumber"
            type="tel"
            value={formData.phoneNumber}
            onChange={handleInputChange}
            placeholder="Enter your phone number"
            required
            disabled={isSubmitting}
          />
        </div>

        <div className="space-y-2 md:col-span-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Enter your email address"
            required
            disabled={isSubmitting}
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="flex-1 sm:flex-none"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit Interest"
          )}
        </Button>
        
        <Button 
          type="button" 
          variant="outline" 
          onClick={() => setFormData({
            name: "",
            college: "",
            studentId: "",
            phoneNumber: "",
            email: "",
          })}
          disabled={isSubmitting}
          className="flex-1 sm:flex-none"
        >
          Clear Form
        </Button>
      </div>

      <div className="text-xs text-muted-foreground">
        <p>* Required fields</p>
        <p>By submitting this form, you agree to receive updates about Code of Honour 2.0.</p>
      </div>
    </form>
  );
};

export default InterestForm;
