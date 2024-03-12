import { PaginationResponse, SuccessResponse } from "types";
import http from "..";
import { DonationListType } from "./types";

namespace donation {
  export const createDonation = (body: any) =>
    http.post("/carecenter/donation", {
      hasAuth: true,
      body,
    });
  export const getDonation = (body: any) =>
    http.post<PaginationResponse<DonationListType>>(
      "/carecenter/donation/list",
      {
        hasAuth: true,
        body,
      }
    );
  export const getUser = (id: any) =>
    http.get(`/user/${id}`, {
      hasAuth: true,
    });
  export const updateDonation = (body: any, id: number) =>
    http.put(`/carecenter/donation/${id}`, {
      hasAuth: true,
      body,
    });
  export const deleteDonation = (id: number) =>
    http.del<SuccessResponse>(`/carecenter/donation/${id}`, {
      hasAuth: true,
    });
}

export default donation;
