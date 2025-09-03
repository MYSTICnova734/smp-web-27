export interface RecruitmentForm {
  name: string;
  srn: string;
  contact_no: string;
  email: string;
  department: string;
  year_semester: string;
  is_hostellite: string;
  domain_preference_1: string;
  domain_preference_2: string;
  domain_reason: string;
  domain_knowledge: string;
  domain_experience: string;
  experience_details?: string;
  
  // Design domain specific questions
  design_club_experience?: string;
  design_time_commitment?: string;
  design_software_photoshop?: boolean;
  design_software_illustrator?: boolean;
  design_software_procreate?: boolean;
  design_software_figma?: boolean;
  design_pressure_handling?: string;
  design_group_coordination?: string;

  // Operations domain specific questions
  operations_experience?: string;
  operations_pressure?: string;
  operations_data?: string;

  // Videography & Video Editing domain specific questions
  video_software?: string;
  video_equipment?: string;
  video_portfolio?: string;

  // Hospitality domain specific questions
  hospitality_vehicle?: string;

  // Second preference domain-specific questions
  // Design second preference
  design_software_2?: string;
  design_skill_2?: string;
  design_portfolio_2?: string;

  // Operations second preference
  operations_experience_2?: string;
  operations_pressure_2?: string;
  operations_data_2?: string;

  // Videography second preference
  video_software_2?: string;
  video_equipment_2?: string;
  video_portfolio_2?: string;

  // Hospitality second preference
  hospitality_vehicle_2?: string;
}