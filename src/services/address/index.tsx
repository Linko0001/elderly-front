import http from "..";
import { AllCareCentersType, ResponseType } from "./type";
namespace Address {
  export const city = () =>
    http.get<ResponseType[]>("/public/address/city", {
      hasAuth: true,
    });
  export const district = (id: any) =>
    http.get<ResponseType[]>(`/public/address/district/${id}`, {
      hasAuth: true,
    });
  export const khoroo = (id: any) =>
    http.get<ResponseType[]>(`/public/address/khoroo/${id}`, {
      hasAuth: true,
    });
  export const AllCareCenters = (body: any) =>
    http.get<AllCareCentersType[]>("/carecenter/care_center/active/all", {
      hasAuth: true,
      body,
    });
}

export default Address;

//userAppTerms
