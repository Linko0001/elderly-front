import { PaginationResponse, SuccessResponse } from "types";
import http from "..";
import { TrainingList } from "./type";

namespace training {
  export const create = (body: any) =>
    http.post("/carecenter/employee", {
      hasAuth: true,
      body,
    });
  export const getTraining = (body: any) =>
    http.post<PaginationResponse<TrainingList>>("/carecenter/employee/list", {
      hasAuth: true,
      body,
    });
  export const getUser = (id: any) =>
    http.get(`/user/${id}`, {
      hasAuth: true,
    });
  export const updateWorkers = (body: any, id: number) =>
    http.put(`/carecenter/employee/${id}`, {
      hasAuth: true,
      body,
    });
  export const deleteWorkers = (id: number) =>
    http.del<SuccessResponse>(`/carecenter/employee/${id}`, {
      hasAuth: true,
    });
}

export default training;
