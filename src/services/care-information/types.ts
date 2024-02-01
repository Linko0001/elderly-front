import { Base } from "types";

export interface CareListProps {
  image: any[];
  name: string;
  brand: string;
}

export enum FilterCrudline {
  Pension = "pension", // AC-1.3
  Paid = "paid", // AC-1.4",
}

export interface FilterCrudButton {
  value: FilterCrudline;
  label: string;
}

export interface CareinformationService extends Base {
  first_name: string;
  last_name?: string;
  rd: string;
  gender?: number;
  age: number;
  is_disability?: boolean;
  education: string;
  occupation?: string;
  pension: number;
  marriage: string;
  family_count: number;
  children_count: number;
  main_address?: string;
  reason?: string;
  laboratory_test: any;
  // price_range?: number;
  // tags?: string[];
  // discount?: number;
  // discount_start_date?: Date;
  // discoutn_end_date?: Date;
  // is_active: boolean;
  // verified_at?: Date;
  // sponsored_at?: Date;
  // commission_event?: number;
  // commission_coupon?: number;
  // commission_product?: number;
  // commission_start_date?: Date;
  // account_number?: string;
  // account_bank?: string;
  // account_holder?: string;
  // total_click: number;
  // subscription_price?: number;
  // subscription_end_date?: Date;
  // subscription_name?: string;
  // is_event: boolean;
  // is_product: boolean;
  // is_coupon: boolean;
  // is_auto_sponsored: boolean;
  // review_count: number;
}
