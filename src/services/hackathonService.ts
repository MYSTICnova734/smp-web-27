import { supabase } from '@/lib/supabase';
import { HackathonInterest, HackathonInterestForm } from '@/types/hackathon';

export const hackathonService = {
  // Submit interest form
  async submitInterest(formData: HackathonInterestForm): Promise<{ data: any; error: any }> {
    try {
      const { data, error } = await supabase
        .from('hackathon_interest')
        .insert([
          {
            name: formData.name.trim(),
            college: formData.college.trim(),
            student_id: formData.studentId.trim(),
            phone_number: formData.phoneNumber.trim(),
            email: formData.email.trim().toLowerCase(),
            created_at: new Date().toISOString(),
          }
        ])
        .select();

      return { data, error };
    } catch (error) {
      console.error('Error submitting hackathon interest:', error);
      return { data: null, error };
    }
  },

  // Get all interest submissions (for admin purposes)
  async getAllInterests(): Promise<{ data: HackathonInterest[] | null; error: any }> {
    try {
      const { data, error } = await supabase
        .from('hackathon_interest')
        .select('*')
        .order('created_at', { ascending: false });

      return { data, error };
    } catch (error) {
      console.error('Error fetching hackathon interests:', error);
      return { data: null, error };
    }
  },

  // Check if email already exists
  async checkEmailExists(email: string): Promise<{ exists: boolean; error: any }> {
    try {
      const { data, error } = await supabase
        .from('hackathon_interest')
        .select('email')
        .eq('email', email.toLowerCase())
        .single();

      return { exists: !!data, error };
    } catch (error) {
      // If no data found, it's not an error - email doesn't exist
      if (error?.code === 'PGRST116') {
        return { exists: false, error: null };
      }
      return { exists: false, error };
    }
  },

  // Check if student ID already exists
  async checkStudentIdExists(studentId: string): Promise<{ exists: boolean; error: any }> {
    try {
      const { data, error } = await supabase
        .from('hackathon_interest')
        .select('student_id')
        .eq('student_id', studentId.trim())
        .single();

      return { exists: !!data, error };
    } catch (error) {
      // If no data found, it's not an error - student ID doesn't exist
      if (error?.code === 'PGRST116') {
        return { exists: false, error: null };
      }
      return { exists: false, error };
    }
  }
};
