import { Patient } from "../types/patient";
import { PatientCheckResult } from "../types/patient-check-result";

export interface TemperatureChecksParams {
  patient: Patient;
  patient_check_results: PatientCheckResult;
}

/**
 * Evaluates temperature levels and updates risk score and fever status.
 * Marks missing_data flag if temperature field is absent or invalid.
 */
export function temperatureChecks({
  patient,
  patient_check_results,
}: TemperatureChecksParams): void {
  if (patient.temperature === undefined || typeof patient.temperature !== 'number' || isNaN(patient.temperature)) {
    patient_check_results.missing_data = true;

    return;
  }

  const temp = patient.temperature;

  switch (true) {
    case temp <= 99.5:
      return;

    case temp >= 99.6 && temp <= 100.9:
      patient_check_results.score += 1;
      patient_check_results.has_fever = true;
      break;

    case temp >= 101.0:
      patient_check_results.score += 2;
      patient_check_results.has_fever = true;
      break;
  }
}
