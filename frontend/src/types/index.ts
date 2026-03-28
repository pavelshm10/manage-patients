export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  requestCount: number;
}

export interface HighHeartRateEvent {
  patientId: string;
  patientName: string;
  timestamp: string;
  heartRate: number;
}

export interface HeartRateAnalytics {
  patientId: string;
  patientName: string;
  startDate: string | null;
  endDate: string | null;
  average: number | null;
  max: number | null;
  min: number | null;
  readingCount: number;
}
