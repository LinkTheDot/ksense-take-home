import { getPatients } from "./patients";
import { Patient } from "../types/patient";

/**
 * Fetches all patient records across all pages from the API.
 */
export async function getAllPatients(): Promise<Patient[]> {
  const allPatients: Patient[] = [];

  let currentPage = 1;
  let hasNext = true;

  while (hasNext) {
    const response = await getPatients({ page: currentPage });

    allPatients.push(...response.data);

    hasNext = response.pagination.hasNext;
    currentPage++;
  }

  return allPatients;
}
