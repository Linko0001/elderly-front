import { PaginationResponse, SuccessResponse } from "types";
import http from "..";

namespace careInformation {
  export const create = (body: any) =>
    http.post("/carecenter/elderly", {
      hasAuth: true,
      body,
    });
  export const getElderlyList = (body: any) =>
    http.post<PaginationResponse<any>>("/carecenter/elderly/list", {
      hasAuth: true,
      body,
    });
  export const getUser = (id: any) =>
    http.get(`/user/${id}`, {
      hasAuth: true,
    });
  export const getLaboratory = () =>
    http.get(`/carecenter/elderly/laboratory_tests`, {
      hasAuth: true,
    });
  export const updateElderly = (body: any, id: number) =>
    http.put(`/carecenter/elderly/${id}`, {
      hasAuth: true,
      body,
    });
  export const deleteElderly = (id: number) =>
    http.del<SuccessResponse>(`/carecenter/elderly/${id}`, {
      hasAuth: true,
    });
}

export default careInformation;
