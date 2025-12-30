export const API_CONFIG = {
  BASE_URL: 'https://assessment.ksensetech.com/api',
  API_KEY: process.env.API_KEY || "",
  ENDPOINTS: {
    PATIENTS: '/patients'
  },
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10
};

export const RETRY_CONFIG = {
  MAX_RETRIES: 3,
  INITIAL_DELAY_MS: 1000,
  MAX_DELAY_MS: 10000,
  BACKOFF_MULTIPLIER: 2,
  RATE_LIMIT_RETRY_DELAY_MS: 5000
};
