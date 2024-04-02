import { PaginationResponse, SuccessResponse } from "types";
import http from "..";
import { CashDonationType, NormativeBudgesTypeList, Spent30 } from "./type";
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

  // Хандивийн зарцуулалт
  export const listDonationSpend = (body: any) =>
    http.post<PaginationResponse<any>>(`/carecenter/dontation_expense/list`, {
      hasAuth: true,
      body,
    });

  export const CreateDonationSpend = (body: any) =>
    http.post<SuccessResponse>("/carecenter/dontation_expense", {
      hasAuth: true,
      body,
    });
  export const updateDonationSpend = (body: any, id: any) =>
    http.put<SuccessResponse>(`/carecenter/dontation_expense/${id}`, {
      hasAuth: true,
      body,
    });
  export const deleteDonationSpend = (id: any) =>
    http.del<SuccessResponse>(`/carecenter/dontation_expense/${id}`, {
      hasAuth: true,
    });

  // Норматив
  export const listNorBudget = (body: any) =>
    http.post<PaginationResponse<NormativeBudgesTypeList>>(
      `/carecenter/normative_expense_budget/list`,
      {
        hasAuth: true,
        body,
      }
    );
  export const listNorDetail = (body: any) =>
    http.post<PaginationResponse<any>>(`/carecenter/normative_expense/list`, {
      hasAuth: true,
      body,
    });
  export const CreateNorBudget = (body: any) =>
    http.post<SuccessResponse>("/carecenter/normative_expense_budget", {
      hasAuth: true,
      body,
    });
  export const CreateNorDetail = (body: any) =>
    http.post<SuccessResponse>("/carecenter/normative_expense", {
      hasAuth: true,
      body,
    });
  export const updateNor = (body: any, id: any) =>
    http.put<SuccessResponse>(`/carecenter/dontation_expense/${id}`, {
      hasAuth: true,
      body,
    });
  export const deleteNor = (id: any) =>
    http.del<SuccessResponse>(`/carecenter/dontation_expense/${id}`, {
      hasAuth: true,
    });
}

export default finance;
