type ActualCredential =
  | { sessionToken: string; password?: never }
  | { password: string; sessionToken?: never };

export interface ActualConfig {
  serverURL: string;
  credential: ActualCredential;
  syncID: string;
}

export interface Config {
  port: number | string;
  syncIntervalMs: number;
  authToken?: string;
  actual: ActualConfig;
}

export function loadConfig(env = process.env): Config {
  const {
    ACTUAL_SERVER_URL: serverURL,
    ACTUAL_API_KEY: sessionToken,
    ACTUAL_PASSWORD: password,
    ACTUAL_BUDGET_SYNC_ID: syncID,
  } = env;
  if (!serverURL || !syncID) {
    throw new Error('ACTUAL_SERVER_URL and ACTUAL_BUDGET_SYNC_ID must be set');
  }
  const credential = sessionToken ? { sessionToken } : password ? { password } : undefined;
  if (!credential) {
    throw new Error('ACTUAL_API_KEY or ACTUAL_PASSWORD must be set');
  }
  return {
    port: env.PORT || 3000,
    syncIntervalMs: (Number(env.ACTUAL_REFRESH_INTERVAL_SECONDS) || 60) * 1000,
    authToken: env.AUTH_TOKEN || undefined,
    actual: { serverURL, credential, syncID },
  };
}
