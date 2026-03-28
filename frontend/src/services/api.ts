import { Patient, HighHeartRateEvent, HeartRateAnalytics } from '../types';

const BASE_URL = 'http://localhost:3001/api';

async function request<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message ?? 'Request failed');
  }
  return res.json();
}

export const api = {
  getPatients: () => request<Patient[]>(`${BASE_URL}/patients`),

  getPatientById: (id: string) => request<Patient>(`${BASE_URL}/patients/${id}`),

  getHighHeartRateEvents: () =>
    request<HighHeartRateEvent[]>(`${BASE_URL}/patients/high-heart-rate`),

  getAnalytics: (patientId: string, startDate?: string, endDate?: string) => {
    const params = new URLSearchParams();
    if (startDate) params.set('startDate', startDate);
    if (endDate) params.set('endDate', endDate);
    const qs = params.toString() ? `?${params.toString()}` : '';
    return request<HeartRateAnalytics>(`${BASE_URL}/patients/${patientId}/analytics${qs}`);
  },

  getRequestCounts: () => request<Patient[]>(`${BASE_URL}/patients/request-counts`),
};
