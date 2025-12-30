import { createPatientResults } from "./types/patient-results";
import { getAllPatients } from "./api/get-all-patients";
import { runChecks } from "./patient-checks/run-checks";
import { submitAssessment } from "./api/submit-assessment";

async function main() {
  const patient_results = createPatientResults();

  const patients = await getAllPatients();

  console.log(`Retrieved ${patients.length} patients`);

  runChecks(patients, patient_results);

  console.log(`High risk patients: ${patient_results.high_risk_patients.length}`);
  console.log(`Fever patients: ${patient_results.fever_patients.length}`);
  console.log(`Data quality issues: ${patient_results.data_quality_issues.length}`);

  console.log('\nSubmitting assessment...\n');

  const response = await submitAssessment(patient_results);

  console.log(JSON.stringify(response, null, 2));
}

main();
