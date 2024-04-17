import { ReportPlanInterface } from "service/report/types";
import { Base } from "types";

export interface ReportUniteDetailInterface extends Base {
  report_plan_id: number;
  report_plan?: ReportPlanInterface;

  numbers: ReportUniteNumberInterface[];
}

export interface ReportUniteNumberInterface extends Base {
  category_name: string;
  service: {
    count: number;
    count_female: number;
    amount: number;
    amount_female: number;
  };
  elderly: {
    count: number;
    count_female: number;
    amount: number;
    amount_female: number;
  };
  disability: {
    count: number;
    count_female: number;
    amount: number;
    amount_female: number;
  };
}

export interface ReportPlanOtherInterface {
  report_plan_id: number;
  report_plan?: ReportPlanInterface;
  status: number;
}
