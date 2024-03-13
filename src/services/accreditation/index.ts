import { PaginationResponse } from 'types';
import http from '..';
import { Accreditation, AccreditationInput } from './types';

export const keys = {
  terms: 'terms',
  faq: 'faq',
  language: 'language',
  commission: 'commission',
  subscription: 'subscription',
};

namespace accreditation {
  export const list = (body: AccreditationInput) =>
    http.post<Accreditation[]>(`carecenter/accreditation/list`, {
      body,
      hasAuth: true,
    });
  export const get = (id: number) =>
    http.get<Accreditation>(`carecenter/accreditation/get/${id}`, {
      hasAuth: true,
    });
  export const update = (id: number) =>
    http.put<Accreditation>(`carecenter/accreditation/update/${id}`, {
      hasAuth: true,
    });
  export const sendRequest = (id: number) =>
    http.put<Accreditation>(`carecenter/accreditation/send_request/${id}`, {
      hasAuth: true,
    });
}

export default accreditation;
