import { AntdFile } from "types";

export interface CreateElderlyInput {
  email: string;
  first_name: string;
  bio: string;
  last_name: string;
  phone: string;
  is_active: boolean;
  company_rd?: string;
  password?: string;
  profile_id?: number;
  profile?: AntdFile[];
  cover_id?: number;
  cover?: AntdFile[];
  nick_name: string;
  phone_number: string;
  birthday: string;
  facebook: string;
  youtube: string;
  linkedin: string;
  instagram: string;
  role_id: number;
  registration_number: string;
  company_type: string[];
  last_name_mn: string;
  first_name_mn: string;
}