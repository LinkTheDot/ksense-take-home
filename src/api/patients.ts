import { API_CONFIG, RETRY_CONFIG } from '../constants/api';
import { PatientsResponse } from '../types/patient';
import { Patient } from '../types/patient';
import { fetchWithRetry } from '../utils/fetch-with-retry';

export interface GetPatientsParams {
  page?: number;
  limit?: number;
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Validates API response structure including pagination metadata.
 */
function validateResponse(data: any): data is PatientsResponse {
  return (
    typeof data === 'object' &&
    data !== null &&
    Array.isArray(data.data) &&
    typeof data.pagination === 'object' &&
    data.pagination !== null &&
    typeof data.pagination.page === 'number' &&
    typeof data.pagination.limit === 'number' &&
    typeof data.pagination.total === 'number' &&
    typeof data.pagination.totalPages === 'number' &&
    typeof data.pagination.hasNext === 'boolean'
  );
}

/**
 * Checks if any patient record is missing required fields or has invalid structure.
 */
function hasInvalidPatientData(patients: any[]): boolean {
  return patients.some(patient =>
    !patient ||
    typeof patient !== 'object' ||
    !patient.patient_id ||
    typeof patient.patient_id !== 'string'
  );
}

/**
 * Fetches patient data from API endpoint with HTTP retry logic.
 * Returns malformed data after retry attempts run out.
 */
async function fetchPatients(url: string, allowInvalidData = false): Promise<PatientsResponse> {
  const response = await fetchWithRetry(url, {
    method: 'GET',
    headers: {
      'x-api-key': API_CONFIG.API_KEY
    }
  });

  const rawData = await response.json();

  if (!validateResponse(rawData)) {
    throw new Error('Invalid response format received from API');
  }

  if (!allowInvalidData && hasInvalidPatientData(rawData.data)) {
    throw new Error('Malformed patient data received from API');
  }

  return {
    data: rawData.data as Patient[],
    pagination: rawData.pagination
  };
}

/**
 * Retrieves paginated patient data with automatic retry on failures.
 * Accepts malformed patient records on final retry attempt.
 */
export async function getPatients({
  page = API_CONFIG.DEFAULT_PAGE,
  limit = API_CONFIG.DEFAULT_LIMIT
}: GetPatientsParams = {}, retryCount = 0): Promise<PatientsResponse> {
  const url = new URL(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.PATIENTS}`);

  url.searchParams.set('page', page.toString());
  url.searchParams.set('limit', limit.toString());

  const isLastRetry = retryCount === RETRY_CONFIG.MAX_RETRIES;

  try {
    return await fetchPatients(url.toString(), isLastRetry);
  } catch (error) {
    if (retryCount < RETRY_CONFIG.MAX_RETRIES) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.warn(`${errorMessage}. Retrying in ${RETRY_CONFIG.INITIAL_DELAY_MS}ms (${retryCount + 1}/${RETRY_CONFIG.MAX_RETRIES})`);

      await sleep(RETRY_CONFIG.INITIAL_DELAY_MS);

      return getPatients({ page, limit }, retryCount + 1);
    }

    throw error;
  }
}
