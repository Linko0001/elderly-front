import dayjs from "dayjs";
import { atom } from "jotai";
import { ReportPlanOtherInterface } from "service/report-detail/type";

export interface ReportFormInterface {
  year: number;
}
export const reportForm = atom<ReportFormInterface>({ year: dayjs().year() });

export interface ReportDetailFormInterface {
  year: number;
  period: number;
  month?: number;
  code?: string;
  isFirst?: boolean;
  plan?: ReportPlanOtherInterface;
}

export const reportDetailForm = atom<ReportDetailFormInterface>({
  year: dayjs().year(),
  period: 1,
  month: dayjs().month() + 1,
});
