import { Base } from "types";

export interface MerchantService extends Base {
  merchant_id?: number;
  name: string;
  logo?: string;
  categories: string[];
  banners?: string[];
  photos?: string[];
  menus?: string[];
  description?: string;
  description_mn?: string;
  total_rating?: number;
}

export enum GenderType {
  male = 0,
  female = 1,
}

export interface WorkerList {
  id: number;
  created_at: string;
  updated_at: string;
  profile_id: number;
  profile: Profile;
  family_name: string;
  rd: string;
  birth_date: string;
  gender: number;
  is_disability: boolean;
  salary: number;
  first_name: string;
  last_name: string;
  email: string;
  is_active: boolean;
  phone: string;
  position: string;
  care_center_id: number;
  total_worked_year: number;
  worker_year: number;
}

export interface Profile {
  id: number;
  created_at: string;
  updated_at: string;
  file_name: string;
  original_name: string;
  physical_path: string;
  extention: string;
  file_size: number;
}
