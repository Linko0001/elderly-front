import { FileInterface } from "service/file/types";
import { Base } from "types";

export enum FilterTypeline {
  A13 = "A13", // AC-1.3
  A14 = "A14", // AC-1.4",
  A15 = "A15", // "AC-1.5",
  A16 = "A16", // "AC-1.6",
}

export enum REPORT_PLAN_TYPE {
  PERFORMANCE = 1,
  PLANS = 2,
  NEWS = 3,
}

export interface FilterReportButton {
  value: FilterTypeline;
  label: string;
}

export enum REPORT_STATUS {
  NOTIME_SUBMIT = 1, // Мэдээ оруулах хугацаа болоогүй
  AVAILABLE = 2, // Мэдээ оруулах хугацаа болсон
  LATE_SENT = 3, // Хоцорч оруулсан
  SENT = 4, // Мэдээ илгээсэн / Хугацаандаа оуулсан
  CONFIRMED = 5, // Батлагдсан
  RETURNED = 6, // Буцаасан тайлан
}

export enum REPORT_CODE {
  EXPENSE = "expense",
  NORMATIVE_EXPENSE = "normative_expense",
  DONATION = "donation",
}

export interface ReportMonthlyInterface {
  monthly_day: number;
  months: ReportMonthInterface[];
  name: string;
  plan_type: REPORT_PLAN_TYPE;
  is_difficulty: boolean;
  code?: REPORT_CODE;
  report_id: number;
}

export interface ReportHalfYearInterface {
  name: string;
  plan_type: REPORT_PLAN_TYPE;
  half_year: ReportMonthInterface[];
  half_year_month_end: number;
  half_year_month_start: number;
  half_year_month_start_day: number;
  half_year_month_end_day: number;
  is_difficulty: boolean;
  code?: REPORT_CODE;
  report_id: number;
}

export interface ReportMonthBaseInterface extends Base {
  approved_date?: Date;
  approved_user_id: number;
  care_center_id: number;
  report_excel_id: number;
  report_pdf_id: number;
  report_excel?: FileInterface;
  report_pdf?: FileInterface;
  report_plan_id: number;
  status: REPORT_STATUS;
}

export interface ReportHalfYearBaseInterface extends Base {
  approved_date?: Date;
  approved_user_id: number;
  care_center_id: number;
  report_excel_id: number;
  report_pdf_id: number;
  report_excel?: FileInterface;
  report_pdf?: FileInterface;
  report_plan_id: number;
  status: REPORT_STATUS;
}

export interface ReportMonthInterface {
  name: string;
  status: number;
}
