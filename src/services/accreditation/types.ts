import { User } from 'service/auth/type';
import { FileInterface } from 'service/file/types';

export interface Accreditation {
  id: number;
  created_at: string;
  updated_at: string;
  care_center_id: number;
  year: number;
  letter_of_request: FileInterface[];
  resumes_of_employees: FileInterface[];
  company_profile: FileInterface[];
  company_certificate: FileInterface[];
  further_improvement_plan: FileInterface[];
  conclusion_of_security: FileInterface[];
  standardized_report: FileInterface[];
  financial_statement: FileInterface[];
  activity_report: FileInterface[];
  year_end_report: FileInterface[];
  created_employee_id: number;
  user_id: number;
  user: User;
  status: number;
  approved_date: Date;
}

export interface AccreditationInput {
  birthday?: string[];
  created_at?: string[];
  current_city?: string;
  deleted_at?: string[];
  email?: string;
  first_name?: string;
  gender?: string;
  is_all?: boolean;
  last_name?: string;
  limit?: number;
  nickname?: string;
  page?: number;
  phone?: string;
  phone_locale?: string;
  updated_at?: string[];
}
