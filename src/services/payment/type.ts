import { Base } from 'types';

export interface PaymentInterface extends Base {
  care_center_id: number;
  care_center_elderly_id: number;
  care_center_elderly: any;
  year: number;
  month: number;
  amount: number;
  date: string;
  delivered_type: number;
  credentials: any;
  created_employee_id: number;
}
