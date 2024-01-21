import { PaginationResponse, SuccessResponse } from "types";
import http from "../..";
// import { WorkerList } from "./type";

namespace reportA16 {
  export const getReportA16 = (body: any) =>
    http.post<PaginationResponse<any>>("/carecenter/employee/list", {
      hasAuth: true,
      body,
    });
}

export default reportA16;
