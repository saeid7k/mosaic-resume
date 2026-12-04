export const GA_IGNORE_KEY = "ga_ignore";
const GA_IGNORE_EXPIRY = 60 * 60 * 24 * 365; // 1 year in seconds

export function setAnalyticsIgnored() {
  localStorage.setItem(GA_IGNORE_KEY, "true");
  document.cookie = `${GA_IGNORE_KEY}=true; path=/; max-age=${GA_IGNORE_EXPIRY}; SameSite=Lax`;
}

export function isAnalyticsIgnored() {
  try {
    if (localStorage.getItem(GA_IGNORE_KEY) === "true") return true;
  } catch {}
  return document.cookie.split("; ").some((c) => c === `${GA_IGNORE_KEY}=true`);
}
