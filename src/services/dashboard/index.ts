import http from "..";
import {
  CareCenterDetail,
  CareCenterListInterface,
  DashboardFilter,
} from "./types";

namespace Dashboard {
  export const getDashboard = () =>
    http.get<any>("carecenter/dashboard", {
      hasAuth: true,
    });
  export const getCareCenter = (body: DashboardFilter) =>
    http.post<CareCenterDetail>("carecenter/dashboard", {
      hasAuth: true,
      body,
    });
  export const getList = (body: any) =>
    http.post<CareCenterListInterface[]>(`/carecenter/list`, {
      hasAuth: true,
      body: body ? body : {},
    });
}

export default Dashboard;
