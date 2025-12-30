import { RETRY_CONFIG } from '../constants/api';

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Executes HTTP request with automatic retry on failures and rate limiting.
 * Handles 429 rate limit, 5xx server errors, and network failures.
 */
export async function fetchWithRetry(
  url: string,
  options: RequestInit,
  retryCount = 0
): Promise<Response> {
  try {
    const response = await fetch(url, options);

    if (response.status === 429) {
      if (retryCount < RETRY_CONFIG.MAX_RETRIES) {
        console.warn(`Rate limited. Retrying in ${RETRY_CONFIG.RATE_LIMIT_RETRY_DELAY_MS}ms (${retryCount + 1}/${RETRY_CONFIG.MAX_RETRIES})`);

        await sleep(RETRY_CONFIG.RATE_LIMIT_RETRY_DELAY_MS);

        return fetchWithRetry(url, options, retryCount + 1);
      }

      throw new Error('Rate limit exceeded. Max retries reached.');
    }

    if (response.ok) {
      return response;
    }

    if (response.status >= 500 || !response.ok) {
      if (retryCount < RETRY_CONFIG.MAX_RETRIES) {
        console.warn(`Request failed (${response.status}). Retrying in ${RETRY_CONFIG.INITIAL_DELAY_MS}ms (${retryCount + 1}/${RETRY_CONFIG.MAX_RETRIES})`);

        await sleep(RETRY_CONFIG.INITIAL_DELAY_MS);

        return fetchWithRetry(url, options, retryCount + 1);
      }
    }

    throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
  } catch (error) {
    if (retryCount < RETRY_CONFIG.MAX_RETRIES) {
      console.warn(`Network error. Retrying in ${RETRY_CONFIG.INITIAL_DELAY_MS}ms (${retryCount + 1}/${RETRY_CONFIG.MAX_RETRIES})`);

      await sleep(RETRY_CONFIG.INITIAL_DELAY_MS);

      return fetchWithRetry(url, options, retryCount + 1);
    }

    throw error;
  }
}
