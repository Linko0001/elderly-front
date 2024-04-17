import { CareCenterListInterface } from "service/dashboard/types";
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
  NOT_SENT = 0, // Мэдээ илгээгээгүй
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
  UNITED = "united_report",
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

// ReportPlan struct {
//   Base
//   IsDifficult           bool         gorm:"is_difficult" json:"is_difficult"                                  //
//   Code                  string       gorm:"column:code" json:"code"                                           //
//   CreatedUserID         uint         gorm:"column:created_user_id" json:"created_user_id,omitempty"           //
//   CreatedUser           *User        gorm:"foreignKey:CreatedUserID" json:"created_user,omitempty"            //
//   ModifiedUserID        *uint        gorm:"column:modified_user_id" json:"modified_user_id,omitempty"         //
//   ModifiedUser          *User        gorm:"foreignKey:ModifiedUserID" json:"modified_user,omitempty"          //
//   Name                  string       gorm:"column:name" json:"name"                                           //
//   PlanType              uint         gorm:"column:plan_type" json:"plan_type"                                 // Гүйцэтгэл, Төлөвлөгөө, Мэдээ
//   Frequency             uint         gorm:"column:frequency" json:"frequency"                                 // 1-monthly, 2-halfYear
//   MonthlyDay            *uint        gorm:"column:monthly_day" json:"monthly_day"                             //
//   HalfYearMonthStart    *uint        gorm:"column:half_year_month_start" json:"half_year_month_start"         //
//   HalfYearMonthStartDay *uint        gorm:"column:half_year_month_start_day" json:"half_year_month_start_day" //
//   HalfYearMonthEnd      *uint        gorm:"column:half_year_month_end" json:"half_year_month_end"             //
//   HalfYearMonthEndDay   *uint        gorm:"column:half_year_month_end_day" json:"half_year_month_end_day"     //
//   PropertyType          uint         gorm:"column:property_type" json:"property_type"                         // Өмчийн хэлбэр
//   Description           string       gorm:"column:description" json:"description"                             //
//   CareCenters           []CareCenter gorm:"many2many:report_plan_care_centers" json:"care_centers"            //
//   DocumentID            uint         gorm:"column:document_id" json:"document_id"                             // Зураг
//   Document              *File        gorm:"foreignKey:DocumentID" json:"document"                             //
// }

export interface ReportPlanInterface extends Base {
  is_difficult: boolean;
  code: string;
  name: string;
  plan_type: REPORT_PLAN_TYPE;
  frequency: number;
  monthly_day: number;
  half_year_month_start: number;
  half_year_month_start_day: number;
  half_year_month_end: number;
  half_year_month_end_day: number;
  property_type: number;
  description: string;
  care_centers?: CareCenterListInterface[];
  document_id: number;
  document?: FileInterface;
  only_office_token?: string;
}
