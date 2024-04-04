import dayjs from "dayjs";
import { atom } from "jotai";
import {
  ReportHalfYearBaseInterface,
  ReportHalfYearInterface,
  ReportMonthBaseInterface,
  ReportMonthInterface,
  ReportMonthlyInterface,
} from "service/report/types";

export interface ReportFormInterface {
  year: number;
}
export const reportForm = atom<ReportFormInterface>({ year: dayjs().year() });

export interface ReportDetailFormInterface {
  year: number;
  period: number;
  reports?: ReportMonthBaseInterface[] | ReportHalfYearBaseInterface[];
  reportMonth?: ReportMonthInterface;
  month?: number;
  code?: string;
  reportParent?: ReportMonthlyInterface | ReportHalfYearInterface;
  isFirst?: boolean;
}

export const reportDetailForm = atom<ReportDetailFormInterface>({
  year: dayjs().year(),
  period: 1,
});
