import { PatientCheckResult } from "./patient-check-result";

const HIGH_RISK_PATIENT_THREASHOLD: number = 4;

export interface PatientResults {
  high_risk_patients: string[];
  fever_patients: string[];
  data_quality_issues: string[];
}

/**
 * Creates empty patient results container for aggregating check outcomes.
 */
export function createPatientResults(): PatientResults {
  return {
    high_risk_patients: [],
    fever_patients: [],
    data_quality_issues: []
  };
}

/**
 * Adds patient to relevant result categories based on score, fever status, and data quality.
 */
export function addPatientCheckResults(patient_results: PatientResults, patient_check_results: PatientCheckResult): void {
  if (patient_check_results.has_fever) {
    patient_results.fever_patients.push(patient_check_results.patient_id);
  }

  if (patient_check_results.score >= HIGH_RISK_PATIENT_THREASHOLD) {
    patient_results.high_risk_patients.push(patient_check_results.patient_id);
  }

  if (patient_check_results.missing_data) {
    patient_results.data_quality_issues.push(patient_check_results.patient_id)
  }
}
