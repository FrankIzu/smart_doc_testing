/**
 * Environment Configuration for GrabDocs Testing
 * 
 * This file manages different environment configurations.
 * Switch environments using TEST_ENV environment variable:
 * - npm run test:local (default)
 * - npm run test:test
 * - npm run test:stage
 * - npm run test:prod
 */

export interface EnvironmentConfig {
  baseURL: string;
  apiURL: string;
  timeout: number;
  retries: number;
}

export interface TestCredentials {
  username: string;
  password: string;
}

const environments: Record<string, EnvironmentConfig> = {
  local: {
    baseURL: 'http://localhost:3000',
    apiURL: 'http://localhost:5000',
    timeout: 30000,
    retries: 0,
  },
  test: {
    baseURL: 'https://test.grabdocs.com',
    apiURL: 'https://test-api.grabdocs.com',
    timeout: 30000,
    retries: 1,
  },
  stage: {
    baseURL: 'https://stage.grabdocs.com',
    apiURL: 'https://stage-api.grabdocs.com',
    timeout: 30000,
    retries: 1,
  },
  prod: {
    baseURL: 'https://grabdocs.com',
    apiURL: 'https://api.grabdocs.com',
    timeout: 30000,
    retries: 2,
  },
};

// Get current environment from environment variable or default to 'local'
const currentEnv = process.env.TEST_ENV || 'local';

export const config: EnvironmentConfig = environments[currentEnv];

// Test credentials (consider moving to .env file for security)
export const credentials: TestCredentials = {
  username: process.env.TEST_USER_PRIMARY || 'Izuchukwu',
  password: process.env.TEST_PASS_PRIMARY || 'pass@word',
};

// Secondary user for multi-user tests
export const secondaryCredentials: TestCredentials = {
  username: process.env.TEST_USER_SECONDARY || 'francis',
  password: process.env.TEST_PASS_SECONDARY || 'password123',
};

export const getCurrentEnvironment = (): string => currentEnv;

export const isProduction = (): boolean => currentEnv === 'prod';

export const isLocal = (): boolean => currentEnv === 'local';

