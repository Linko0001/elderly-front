import { SuccessResponse } from "types";
import http from "..";
import { ReportPlanOtherInterface, ReportUniteDetailInterface } from "./type";

namespace reportDetail {
  export const getUniteReportDetail = (body: any) =>
    http.post<ReportUniteDetailInterface>(
      `/carecenter/report/get/consolidated`,
      {
        hasAuth: true,
        body,
      }
    );
  export const updateUniteReportDetail = (body: any) =>
    http.post<SuccessResponse>("/carecenter/report/consolidated", {
      hasAuth: true,
      body,
    });
  export const getPlan = (body: any) =>
    http.post<ReportPlanOtherInterface>(`/carecenter/report/get`, {
      hasAuth: true,
      body,
    });
}

export default reportDetail;
