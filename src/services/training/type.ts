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
  male = "male",
  female = "female",
}

export interface TrainingList {
  id: number;
  created_at: Date;
  updated_at: Date;
  DeletedAt?: Date;
  year?: string;
  type?: string;
  family_name: string;
  rd: string;
  birth_date: Date;
  gender: string;
  is_disability: boolean;
  salary: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  position: string;
  care_center_id: number;
}
