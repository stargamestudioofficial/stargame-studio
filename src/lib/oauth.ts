// Official OAuth launcher for Google, Facebook, and Discord.
// Supports either:
//   1) Supabase / Lovable Cloud Auth (set VITE_SUPABASE_URL)
//   2) Direct official provider OAuth Client IDs (VITE_GOOGLE_CLIENT_ID, VITE_FACEBOOK_APP_ID, VITE_DISCORD_CLIENT_ID)
// IMPORTANT: Access import.meta.env.VITE_* directly so Vite statically replaces them at build time.
// Never shows a fake/custom OAuth credential prompt.

export type OAuthProvider = "google" | "facebook" | "discord";

function getSupabaseUrl(): string {
  return (import.meta.env.VITE_SUPABASE_URL || "").trim();
}
function getGoogleClientId(): string {
  return (import.meta.env.VITE_GOOGLE_CLIENT_ID || "").trim();
}
function getFacebookAppId(): string {
  return (import.meta.env.VITE_FACEBOOK_APP_ID || "").trim();
}
function getDiscordClientId(): string {
  return (import.meta.env.VITE_DISCORD_CLIENT_ID || "").trim();
}

export function isProviderConfigured(provider: OAuthProvider): boolean {
  if (getSupabaseUrl()) return true;
  if (provider === "google") return Boolean(getGoogleClientId());
  if (provider === "facebook") return Boolean(getFacebookAppId());
  if (provider === "discord") return Boolean(getDiscordClientId());
  return false;
}

export function launchOfficialOAuth(provider: OAuthProvider): boolean {
  if (typeof window === "undefined") return false;
  const redirectUri = encodeURIComponent(`${window.location.origin}/auth`);

  const supabaseUrl = getSupabaseUrl();
  if (supabaseUrl) {
    const base = supabaseUrl.replace(/\/+$/, "");
    const next = encodeURIComponent(`${window.location.origin}/feed`);
    window.location.href = `${base}/auth/v1/authorize?provider=${provider}&redirect_to=${next}`;
    return true;
  }

  const googleId = getGoogleClientId();
  if (provider === "google" && googleId) {
    const scope = encodeURIComponent("openid email profile");
    window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(googleId)}&redirect_uri=${redirectUri}&response_type=token&scope=${scope}&prompt=select_account`;
    return true;
  }

  const fbId = getFacebookAppId();
  if (provider === "facebook" && fbId) {
    window.location.href = `https://www.facebook.com/v20.0/dialog/oauth?client_id=${encodeURIComponent(fbId)}&redirect_uri=${redirectUri}&scope=email,public_profile`;
    return true;
  }

  const discordId = getDiscordClientId();
  if (provider === "discord" && discordId) {
    window.location.href = `https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(discordId)}&redirect_uri=${redirectUri}&response_type=token&scope=identify%20email`;
    return true;
  }

  return false;
}
