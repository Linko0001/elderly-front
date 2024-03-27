import { PaginationResponse, SuccessResponse } from "types";
import http from "..";
import { CashDonationType, Spent30 } from "./type";
// import { TransictiontypeList } from "./types";

namespace finance {
  // З0%  ийн зарцуулалт api-service
  export const listSpend30 = (body: any) =>
    http.post<PaginationResponse<Spent30>>(`/carecenter/expense/list`, {
      hasAuth: true,
      body,
    });
  export const CreateSpend30 = (body: any) =>
    http.post<SuccessResponse>("/carecenter/expense", {
      hasAuth: true,
      body,
    });
  export const updateSpend30 = (body: any, id: any) =>
    http.put<SuccessResponse>(`/carecenter/expense/${id}`, {
      hasAuth: true,
      body,
    });
  export const deleteSpend30 = (id: any) =>
    http.del<SuccessResponse>(`/carecenter/expense/${id}`, {
      hasAuth: true,
    });

  // Хандивийн бүрдүүлэлт төрөл : Мөнгөн хандив
  export const listDonationMoney = (body: any) =>
    http.post<PaginationResponse<CashDonationType>>(
      `/carecenter/donation/list`,
      {
        hasAuth: true,
        body,
      }
    );
  export const CreateDonationMoney = (body: any) =>
    http.post<SuccessResponse>("/carecenter/donation", {
      hasAuth: true,
      body,
    });
  export const updateDonationMoney = (body: any, id: any) =>
    http.put<SuccessResponse>(`/carecenter/donation/${id}`, {
      hasAuth: true,
      body,
    });
  export const deleteDonatioMoney = (id: any) =>
    http.del<SuccessResponse>(`/carecenter/donation/${id}`, {
      hasAuth: true,
    });
}

export default finance;
