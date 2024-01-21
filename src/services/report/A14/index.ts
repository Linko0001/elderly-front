import { PaginationResponse } from "types";
import http from "../..";
import { A14TYPE } from "./type";

namespace reportA14 {
  export const getReportA14 = (body: any) =>
    http.post<PaginationResponse<A14TYPE>>("/carecenter/employee/list", {
      hasAuth: true,
      body,
    });
}

export default reportA14;
