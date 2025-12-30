import { Patient } from "../types/patient";
import { PatientCheckResult } from "../types/patient-check-result";

export interface AgeChecksParams {
  patient: Patient;
  patient_check_results: PatientCheckResult;
}

/**
 * Evaluates patient age and updates risk score.
 * Marks missing_data flag if age field is absent or invalid.
 */
export function ageChecks({
  patient,
  patient_check_results,
}: AgeChecksParams): void {
  if (patient.age === undefined || typeof patient.age !== 'number' || isNaN(patient.age)) {
    patient_check_results.missing_data = true;

    return;
  }

  const age = patient.age;

  switch (true) {
    case age < 40:
      return;

    case age >= 40 && age <= 65:
      patient_check_results.score += 1;
      break;

    case age > 65:
      patient_check_results.score += 2;
      break;
  }
}
