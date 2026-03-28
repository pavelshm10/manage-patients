import { Injectable, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import {
  Patient,
  HeartRateReading,
  HighHeartRateEvent,
  HeartRateAnalytics,
  PatientWithRequestCount,
} from './interfaces/patient.interface';

const DATA_PATH = path.resolve(process.cwd(), '..', 'patients.json');

@Injectable()
export class PatientsService {
  private readonly requestCounts: Map<string, number> = new Map();

  private loadData(): { patients: Patient[]; heartRateReadings: HeartRateReading[] } {
    const raw = fs.readFileSync(DATA_PATH, 'utf-8');
    return JSON.parse(raw);
  }

  getAllPatients(): PatientWithRequestCount[] {
    const { patients } = this.loadData();
    return patients.map((p) => ({
      ...p,
      requestCount: this.requestCounts.get(p.id) ?? 0,
    }));
  }

  getPatientById(id: string): PatientWithRequestCount {
    const { patients } = this.loadData();
    const patient = patients.find((p) => p.id === id);
    if (!patient) throw new NotFoundException(`Patient ${id} not found`);

    const count = (this.requestCounts.get(id) ?? 0) + 1;
    this.requestCounts.set(id, count);

    return { ...patient, requestCount: count };
  }

  getHighHeartRateEvents(): HighHeartRateEvent[] {
    const { patients, heartRateReadings } = this.loadData();
    return heartRateReadings
      .filter((r) => r.heartRate > 100)
      .map((r) => {
        const patient = patients.find((p) => p.id === r.patientId);
        return {
          patientId: r.patientId,
          patientName: patient?.name ?? 'Unknown',
          timestamp: r.timestamp,
          heartRate: r.heartRate,
        };
      })
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  }

  getHeartRateAnalytics(
    patientId: string,
    startDate?: string,
    endDate?: string,
  ): HeartRateAnalytics {
    const { patients, heartRateReadings } = this.loadData();
    const patient = patients.find((p) => p.id === patientId);
    if (!patient) throw new NotFoundException(`Patient ${patientId} not found`);

    let readings = heartRateReadings.filter((r) => r.patientId === patientId);

    if (startDate) {
      const start = new Date(startDate).getTime();
      readings = readings.filter((r) => new Date(r.timestamp).getTime() >= start);
    }
    if (endDate) {
      const end = new Date(endDate).getTime();
      readings = readings.filter((r) => new Date(r.timestamp).getTime() <= end);
    }

    if (readings.length === 0) {
      return {
        patientId,
        patientName: patient.name,
        startDate: startDate ?? null,
        endDate: endDate ?? null,
        average: null,
        max: null,
        min: null,
        readingCount: 0,
      };
    }

    const rates = readings.map((r) => r.heartRate);
    const average = Math.round((rates.reduce((a, b) => a + b, 0) / rates.length) * 10) / 10;
    const max = Math.max(...rates);
    const min = Math.min(...rates);

    return {
      patientId,
      patientName: patient.name,
      startDate: startDate ?? null,
      endDate: endDate ?? null,
      average,
      max,
      min,
      readingCount: readings.length,
    };
  }

  getRequestCounts(): PatientWithRequestCount[] {
    const { patients } = this.loadData();
    return patients.map((p) => ({
      ...p,
      requestCount: this.requestCounts.get(p.id) ?? 0,
    }));
  }
}
