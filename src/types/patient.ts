import { PaginatedResponse } from "./api-response";

// {
//   "patient_id": "DEMO003",
//   "name": "SkillsTest, Bob",
//   "age": 34,
//   "gender": "M",
//   "blood_pressure": "110/70",
//   "temperature": 98.4,
//   "visit_date": "2024-01-17",
//   "diagnosis": "Routine_Checkup",
//   "medications": "n/a"
// },
export interface Patient {
  patient_id: string;
  age?: number;
  blood_pressure?: string;
  temperature?: number;
}

export type PatientsResponse = PaginatedResponse<Patient>;
