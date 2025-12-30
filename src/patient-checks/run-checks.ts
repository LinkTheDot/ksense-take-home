import { Patient } from "../types/patient";
import { createPatientCheckResult } from "../types/patient-check-result";
import { PatientResults, addPatientCheckResults } from "../types/patient-results";
import { bloodPressureChecks } from "./blood-pressure";
import { temperatureChecks } from "./temperature";
import { ageChecks } from "./age";

/**
 * Runs all health checks on patient list and aggregates results.
 */
export function runChecks(patients: Patient[], patient_results: PatientResults): void {
  for (const patient of patients) {
    const patient_check_results = createPatientCheckResult(patient);

    bloodPressureChecks({ patient, patient_check_results });
    temperatureChecks({ patient, patient_check_results });
    ageChecks({ patient, patient_check_results });

    addPatientCheckResults(patient_results, patient_check_results);
  }
}
