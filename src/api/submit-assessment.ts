import { API_CONFIG } from '../constants/api';
import { PatientResults } from '../types/patient-results';

/**
 * Submits patient assessment results to the API for grading.
 */
export async function submitAssessment(patient_results: PatientResults): Promise<any> {
  const url = `${API_CONFIG.BASE_URL}/submit-assessment`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_CONFIG.API_KEY
    },
    body: JSON.stringify({
      high_risk_patients: patient_results.high_risk_patients,
      fever_patients: patient_results.fever_patients,
      data_quality_issues: patient_results.data_quality_issues
    })
  });

  if (!response.ok) {
    throw new Error(`Submission failed: ${response.status} ${response.statusText}`);
  }

  return await response.json();
}
