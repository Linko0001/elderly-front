import { PaginationResponse, SuccessResponse } from "types";
import http from "..";
import { Transictionstypelist } from "./types";

namespace transictions {
  export const list = (body: any) =>
    http.post<PaginationResponse<Transictionstypelist>>(
      `/carecenter/movement/list`,
      {
        hasAuth: true,
        body,
      }
    );
  export const create = (body: any) =>
    http.post<SuccessResponse>("/ministry/developer_plan", {
      hasAuth: true,
      body,
    });
  export const update = (body: any, id: any) =>
    http.put<SuccessResponse>(`/ministry/developer_plan/${id}`, {
      hasAuth: true,
      body,
    });
  export const deletePlan = (id: any) =>
    http.del<SuccessResponse>(`/ministry/developer_plan/${id}`, {
      hasAuth: true,
    });
}

export default transictions;
