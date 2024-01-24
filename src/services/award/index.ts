import { PaginationResponse, SuccessResponse } from "types";
import http from "..";

namespace award {
  export const create = (body: any) =>
    http.post("/carecenter/reward", {
      hasAuth: true,
      body,
    });
  export const getAward = (body: any) =>
    http.post<PaginationResponse<any>>("/carecenter/reward/list", {
      hasAuth: true,
      body,
    });
  export const getUser = (id: any) =>
    http.get(`/user/${id}`, {
      hasAuth: true,
    });
  export const updatereward = (body: any, id: number) =>
    http.put(`/carecenter/reward/${id}`, {
      hasAuth: true,
      body,
    });
  export const deletereward = (id: number) =>
    http.del<SuccessResponse>(`/carecenter/reward/${id}`, {
      hasAuth: true,
    });
}

export default award;
