import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigins = [
  "https://swim1-tempelhof.lovable.app",
  "https://schwimmkurse-tempelhofer-hafen.de",
  "https://www.schwimmkurse-tempelhofer-hafen.de",
  "https://swim1.de",
  "https://www.swim1.de",
];

// Also allow Lovable preview origins for development
function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  if (allowedOrigins.includes(origin)) return true;
  if (origin.endsWith(".lovable.app") || origin.endsWith(".lovableproject.com")) return true;
  return false;
}

function getCorsHeaders(req: Request) {
  const origin = req.headers.get("origin") || "";
  return {
    "Access-Control-Allow-Origin": isAllowedOrigin(origin) ? origin : allowedOrigins[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
  };
}

// Simple in-memory rate limiting (resets on function cold start)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 5; // Max submissions per window
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour window
const MAX_BODY_CHARS = 20000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_WINDOW_MS });
    return false;
  }

  if (record.count >= RATE_LIMIT) {
    return true;
  }

  record.count++;
  return false;
}

// Must match the options in src/pages/Kontakt.tsx
const validSubjects = [
  "Allgemeine Frage",
  "Frage zu einem Standort",
  "Frage zu Kursen/Warteliste",
  "Feedback",
  "Bäder & Immobilien",
  "Technik & Engineering",
  "Sonstiges",
];

interface ContactRequest {
  first_name: string;
  last_name: string | null;
  email: string;
  subject: string;
  message: string;
}

function validateInput(data: unknown): { valid: boolean; error?: string; data?: ContactRequest } {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return { valid: false, error: "Invalid request body" };
  }

  const { first_name, last_name, email, subject, message } = data as Record<string, unknown>;

  if (typeof first_name !== "string" || first_name.trim().length < 1 || first_name.trim().length > 100) {
    return { valid: false, error: "Vorname muss zwischen 1 und 100 Zeichen haben" };
  }

  let lastName: string | null = null;
  if (last_name !== undefined && last_name !== null && last_name !== "") {
    if (typeof last_name !== "string" || last_name.trim().length > 100) {
      return { valid: false, error: "Nachname darf höchstens 100 Zeichen haben" };
    }
    lastName = last_name.trim() || null;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (typeof email !== "string" || email.length > 255 || !emailRegex.test(email.trim())) {
    return { valid: false, error: "Bitte gib eine gültige E-Mail-Adresse ein" };
  }

  if (typeof subject !== "string" || !validSubjects.includes(subject)) {
    return { valid: false, error: "Bitte wähle ein Thema aus" };
  }

  if (typeof message !== "string" || message.trim().length < 1 || message.trim().length > 5000) {
    return { valid: false, error: "Nachricht muss zwischen 1 und 5000 Zeichen haben" };
  }

  return {
    valid: true,
    data: {
      first_name: first_name.trim(),
      last_name: lastName,
      email: email.trim().toLowerCase(),
      subject,
      message: message.trim(),
    },
  };
}

serve(async (req) => {
  const corsHeaders = getCorsHeaders(req);
  const json = (status: number, body: Record<string, unknown>) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return json(405, { error: "Method not allowed" });
  }

  try {
    // Get client IP for rate limiting
    const clientIP = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
                     req.headers.get("x-real-ip") ||
                     "unknown";

    if (isRateLimited(clientIP)) {
      console.log("Contact form: rate limit exceeded");
      return json(429, { error: "Zu viele Anfragen. Bitte versuche es später erneut.", code: "RATE_LIMITED" });
    }

    // Parse and validate request body
    const raw = await req.text();
    if (raw.length > MAX_BODY_CHARS) {
      return json(413, { error: "Die Nachricht ist zu lang." });
    }

    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return json(400, { error: "Invalid request body" });
    }

    const validation = validateInput(body);
    if (!validation.valid || !validation.data) {
      console.log(`Contact form: validation failed: ${validation.error}`);
      return json(400, { error: validation.error });
    }

    // Create Supabase client with service role for insert
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!supabaseUrl || !supabaseServiceKey) {
      console.error("Missing Supabase configuration");
      throw new Error("Server configuration error");
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { error: insertError } = await supabase.from("contact_messages").insert(validation.data);

    if (insertError) {
      console.error("Contact form: insert error", insertError.code);
      throw insertError;
    }

    console.log("Contact form: message stored");
    return json(200, { success: true });
  } catch (error) {
    console.error("Contact form: submission error", error instanceof Error ? error.message : "unknown");
    return json(500, { error: "Ein Fehler ist aufgetreten. Bitte versuche es später erneut." });
  }
});
