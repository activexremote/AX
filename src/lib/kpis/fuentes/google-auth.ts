import { createSign } from "node:crypto";

import { fetchJson, missingEnv } from "@/lib/kpis/util";

// ══════════════════════════════════════════════════════════
//  Tokens de Google sin dependencias
//
//  · Cuenta de servicio (GA4 y las hojas), por uno de dos caminos:
//      A · Sin clave: Vercel firma un token OIDC por petición, Google lo
//          cambia por uno suyo (federación de identidades, STS) y con él se
//          actúa como la cuenta de servicio. Sólo pide «OIDC Federation»
//          activado en el proyecto de Vercel (los datos van abajo, en WIF).
//      B · Con clave: JWT firmado con RS256 (GOOGLE_SA_EMAIL + GOOGLE_SA_PRIVATE_KEY).
//    Si está la clave se usa la B; si no, la A. Ver docs/panel-marketing.md.
//  · Refresh token de usuario (API de Google Ads): el intercambio OAuth de siempre.
// ══════════════════════════════════════════════════════════

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const cache = new Map<string, { token: string; expiresAt: number }>();

const b64url = (input: string | Buffer): string => Buffer.from(input).toString("base64url");

type TokenResponse = { access_token?: string; expires_in?: number; error?: string; error_description?: string };

function remember(key: string, r: TokenResponse, label: string): string {
  if (!r.access_token) throw new Error(`${label}: ${r.error_description ?? r.error ?? "sin access_token"}`);
  cache.set(key, { token: r.access_token, expiresAt: Date.now() + (r.expires_in ?? 3600) * 1000 });
  return r.access_token;
}

function cached(key: string): string | null {
  const c = cache.get(key);
  return c && Date.now() < c.expiresAt - 60_000 ? c.token : null;
}

/** La clave privada puede venir con los saltos de línea escapados (\n). */
export async function serviceAccountToken(email: string, privateKey: string, scope: string): Promise<string> {
  const key = `sa:${email}:${scope}`;
  const hit = cached(key);
  if (hit) return hit;

  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(JSON.stringify({ iss: email, scope, aud: TOKEN_URL, iat: now, exp: now + 3600 }));
  const signature = b64url(createSign("RSA-SHA256").update(`${header}.${claims}`).sign(privateKey.replace(/\\n/g, "\n")));

  const r = await fetchJson<TokenResponse>(
    TOKEN_URL,
    { method: "POST", body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${header}.${claims}.${signature}` }) },
    "Google OAuth (cuenta de servicio)",
  );
  return remember(key, r, "Google OAuth (cuenta de servicio)");
}

// ───────────── Cuenta de servicio, por cualquiera de los dos caminos ─────────────

// La federación de ActiveXRemote (proyecto de Google Cloud «activexremote-campus»).
// Nada de esto es secreto: sólo dice a qué grupo y cuenta de servicio se pide
// el acceso; quién puede pedirlo lo decide Google (sólo el proyecto «ax» del
// equipo active-x1 de Vercel). Las variables GCP_* lo cambian si hiciera falta.
const WIF = {
  project: () => process.env.GCP_PROJECT_NUMBER || "718268860284",
  pool: () => process.env.GCP_WORKLOAD_IDENTITY_POOL_ID || "vercel",
  provider: () => process.env.GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID || "vercel",
  serviceAccount: () => process.env.GCP_SERVICE_ACCOUNT_EMAIL || "panel-web@activexremote-campus.iam.gserviceaccount.com",
};

/** Lo que falta para pedir tokens de la cuenta de servicio (vacío si nada). */
export function googleAccessMissing(): string[] {
  if (process.env.GOOGLE_SA_PRIVATE_KEY) return missingEnv(["GOOGLE_SA_EMAIL", "GOOGLE_SA_PRIVATE_KEY"]);
  return [];
}

/** Un access token de la cuenta de servicio para `scope`. */
export function googleToken(scope: string): Promise<string> {
  if (process.env.GOOGLE_SA_PRIVATE_KEY) return serviceAccountToken(process.env.GOOGLE_SA_EMAIL ?? "", process.env.GOOGLE_SA_PRIVATE_KEY, scope);
  return federatedToken(scope);
}

type RequestContext = { get?: () => { headers?: Record<string, string | undefined> } | undefined };

/** El token OIDC que Vercel pone en cada petición (o en el entorno, en local y al compilar). */
function vercelOidcToken(): string {
  const ctx = (globalThis as Record<symbol, RequestContext | undefined>)[Symbol.for("@vercel/request-context")]?.get?.();
  const token = ctx?.headers?.["x-vercel-oidc-token"] ?? process.env.VERCEL_OIDC_TOKEN;
  if (!token) throw new Error("Vercel no da token OIDC: activa «OIDC Federation» en Settings → Security del proyecto y vuelve a desplegar.");
  return token;
}

async function federatedToken(scope: string): Promise<string> {
  const sa = WIF.serviceAccount();
  const key = `wif:${sa}:${scope}`;
  const hit = cached(key);
  if (hit) return hit;

  const audience = `//iam.googleapis.com/projects/${WIF.project()}/locations/global/workloadIdentityPools/${WIF.pool()}/providers/${WIF.provider()}`;
  const sts = await fetchJson<TokenResponse>(
    "https://sts.googleapis.com/v1/token",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grantType: "urn:ietf:params:oauth:grant-type:token-exchange",
        audience,
        scope: "https://www.googleapis.com/auth/cloud-platform",
        requestedTokenType: "urn:ietf:params:oauth:token-type:access_token",
        subjectToken: vercelOidcToken(),
        subjectTokenType: "urn:ietf:params:oauth:token-type:jwt",
      }),
    },
    "Google STS (federación con Vercel)",
  );
  if (!sts.access_token) throw new Error(`Google STS (federación con Vercel): ${sts.error_description ?? sts.error ?? "sin access_token"}`);

  const r = await fetchJson<{ accessToken?: string; expireTime?: string }>(
    `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${encodeURIComponent(sa)}:generateAccessToken`,
    { method: "POST", headers: { Authorization: `Bearer ${sts.access_token}`, "Content-Type": "application/json" }, body: JSON.stringify({ scope: [scope], lifetime: "3600s" }) },
    "Google IAM (cuenta de servicio)",
  );
  if (!r.accessToken) throw new Error("Google IAM (cuenta de servicio): sin accessToken");
  cache.set(key, { token: r.accessToken, expiresAt: r.expireTime ? Date.parse(r.expireTime) : Date.now() + 3600_000 });
  return r.accessToken;
}

export async function refreshTokenAccess(clientId: string, clientSecret: string, refreshToken: string): Promise<string> {
  const key = `rt:${clientId}`;
  const hit = cached(key);
  if (hit) return hit;

  const r = await fetchJson<TokenResponse>(
    TOKEN_URL,
    { method: "POST", body: new URLSearchParams({ grant_type: "refresh_token", client_id: clientId, client_secret: clientSecret, refresh_token: refreshToken }) },
    "Google OAuth (refresh token)",
  );
  return remember(key, r, "Google OAuth (refresh token)");
}
