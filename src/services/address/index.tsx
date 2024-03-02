import http from "..";

namespace Address {
  export const getKhoroo = (id: any) =>
    http.get(`/public/address/khoroo/${id}`, {
      hasAuth: true,
    });
  export const getCity = (id: any) =>
    http.get(`/public//address/khoroo/${id}`, {
      hasAuth: true,
    });
  export const allCity = (body: any) =>
    http.post<any>(`/public/address/city`, {
      hasAuth: true,
      body,
    });
}

export default Address;

//userAppTerms
