import { PaginationResponse } from "types";
import http from "../..";
import { A15TYPE } from "./type";

namespace reportA15 {
  export const getReportA15 = (body: any) =>
    http.post<PaginationResponse<A15TYPE>>("/carecenter/employee/list", {
      hasAuth: true,
      body,
    });
}

export default reportA15;
