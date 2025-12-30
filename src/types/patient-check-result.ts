import { Patient } from "./patient";

export interface PatientCheckResult {
  patient_id: string;
  score: number;
  has_fever: boolean;
  missing_data: boolean;
}

/**
 * Initializes check result for a patient with default values.
 */
export function createPatientCheckResult(patient: Patient): PatientCheckResult {
  return {
    patient_id: patient.patient_id,
    score: 0,
    has_fever: false,
    missing_data: false
  };
}
