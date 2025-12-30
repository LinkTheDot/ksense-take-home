import { Patient } from "../types/patient";
import { PatientCheckResult } from "../types/patient-check-result";

export interface BloodPressureChecksParams {
  patient: Patient;
  patient_check_results: PatientCheckResult;
}

/**
 * Parses blood pressure string format (e.g., "120/80") into systolic and diastolic values.
 * Returns null if format is invalid.
 */
function parseBloodPressure(blood_pressure: string): [number, number] | null {
  const parts = blood_pressure.split("/");

  if (parts.length !== 2) {
    return null;
  }

  if (parts[0] === '' || parts[1] === '') {
    return null;
  }

  const systolic = Number(parts[0]);
  const diastolic = Number(parts[1]);

  if (isNaN(systolic) || isNaN(diastolic)) {
    return null;
  }

  return [systolic, diastolic];
}

/**
 * Evaluates blood pressure levels and updates risk score.
 * Marks missing_data flag if blood pressure field is absent or invalid.
 */
export function bloodPressureChecks({
  patient,
  patient_check_results,
}: BloodPressureChecksParams) {
  if (!patient.blood_pressure || typeof patient.blood_pressure !== 'string') {
    patient_check_results.missing_data = true;

    return;
  }

  const result = parseBloodPressure(patient.blood_pressure);

  if (!result) {
    patient_check_results.missing_data = true;

    return;
  }

  const [systolic, diastolic] = result;

  switch (true) {
    case systolic >= 140 || diastolic >= 90:
      patient_check_results.score += 3;
      break;

    case (systolic >= 130 && systolic <= 139) || (diastolic >= 80 && diastolic <= 89):
      patient_check_results.score += 2;
      break;

    case systolic >= 120 && systolic <= 129 && diastolic < 80:
      patient_check_results.score += 1;
      break;

    case systolic < 120 && diastolic < 80:
      return;

    default:
      patient_check_results.missing_data = true;
      break;
  }
}
