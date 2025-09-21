export interface HackathonInterest {
  id?: number;
  name: string;
  college: string;
  student_id: string;
  phone_number: string;
  email: string;
  created_at?: string;
  updated_at?: string;
}

export interface HackathonInterestForm {
  name: string;
  college: string;
  studentId: string;
  phoneNumber: string;
  email: string;
}
