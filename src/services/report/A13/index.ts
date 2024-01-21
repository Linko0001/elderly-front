import { PaginationResponse, SuccessResponse } from "types";
import http from "../..";
// import { WorkerList } from "./type";

namespace reportA13 {
  export const getReportA13 = (body: any) =>
    http.post<PaginationResponse<any>>("/carecenter/employee/list", {
      hasAuth: true,
      body,
    });
}

export default reportA13;
