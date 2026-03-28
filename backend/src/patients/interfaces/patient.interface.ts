export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
}

export interface HeartRateReading {
  patientId: string;
  timestamp: string;
  heartRate: number;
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
  startDate: string;
  endDate: string;
  average: number;
  max: number;
  min: number;
  readingCount: number;
}

export interface PatientWithRequestCount extends Patient {
  requestCount: number;
}
