export const SESSION_TOKEN_KEY = "jonaki.session-token";
export const USER_INFO_KEY = "jonaki.user-info";

export function getApiBaseUrl(): string {
  return process.env.EXPO_PUBLIC_API_BASE_URL ?? "";
}
