import http from "..";
import { ReportUniteDetailInterface } from "./type";

namespace reportDetail {
  export const getUniteReportDetail = (body: any) =>
    http.post<ReportUniteDetailInterface>(`/carecenter/report`, {
      hasAuth: true,
      body,
    });
  export const getHalfYearReportDetail = (body: any) =>
    http.post(`/carecenter/report/get`, { hasAuth: true, body });
}

export default reportDetail;
