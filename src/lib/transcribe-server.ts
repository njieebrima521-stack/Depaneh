import { GoogleGenAI } from "@google/genai";

const ALLOWED_AUDIO_MIMES = new Set([
  "audio/webm",
  "audio/mp4",
  "audio/m4a",
  "audio/ogg",
  "audio/wav",
  "audio/x-wav",
  "audio/mp3",
  "audio/mpeg",
  "audio/aac",
  "audio/flac",
]);

const SERVICE_CATEGORIES = [
  "Emergency vehicle breakdown",
  "Engine problems",
  "Battery problems",
  "Flat tyre",
  "Brake problems",
  "Electrical problems",
  "Overheating",
  "General vehicle inspection",
  "Routine maintenance",
  "Other mechanical problems",
] as const;

const URGENCY_LEVELS = ["Emergency", "Urgent", "Normal"] as const;

// Limit base64 payload to ~6MB (~4.5MB raw audio clip).
const MAX_AUDIO_BASE64_LENGTH = 6 * 1024 * 1024;

let sharedAi: GoogleGenAI | undefined;
let audioAi: GoogleGenAI | undefined;

function getClients() {
  const apiKey = process.env["GEMINI_API_KEY"];
  if (!apiKey) return null;
  if (!sharedAi) {
    sharedAi = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });
  }
  if (!audioAi) {
    // Audio transcription (gemini-3.5-transcribe) requires v1beta on @google/genai >= 3.0.0.
    audioAi = new GoogleGenAI({
      apiKey,
      apiVersion: "v1beta",
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });
  }
  return { sharedAi, audioAi };
}

function normalizeMimeType(raw: string): string {
  const base = raw.split(";")[0]?.trim().toLowerCase() ?? "";
  if (base === "audio/x-m4a") return "audio/mp4";
  if (base === "audio/x-wav") return "audio/wav";
  if (base === "audio/mpeg") return "audio/mp3";
  return base;
}

function jsonResponse(payload: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export async function handleTranscribeRequest(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }

  let body: { audioBase64?: unknown; mimeType?: unknown };
  try {
    body = (await request.json()) as { audioBase64?: unknown; mimeType?: unknown };
  } catch {
    return jsonResponse({ error: "Invalid JSON request body." }, 400);
  }

  const rawAudio = typeof body.audioBase64 === "string" ? body.audioBase64.trim() : "";
  const rawMime = typeof body.mimeType === "string" ? body.mimeType.trim() : "audio/webm";
  const mimeType = normalizeMimeType(rawMime);

  if (!rawAudio) {
    return jsonResponse({ error: "No audio recording was provided." }, 400);
  }
  if (rawAudio.length > MAX_AUDIO_BASE64_LENGTH) {
    return jsonResponse({ error: "Voice note is too large. Please keep it under 2 minutes." }, 413);
  }
  if (!ALLOWED_AUDIO_MIMES.has(mimeType)) {
    return jsonResponse({ error: `Unsupported audio format (${mimeType || "unknown"}).` }, 400);
  }

  const clients = getClients();
  if (!clients) {
    return jsonResponse(
      {
        error:
          "Voice transcription is not configured yet. Please check your GEMINI_API_KEY secret in Settings > Secrets.",
      },
      503,
    );
  }

  try {
    const transcription = await clients.audioAi.interactions.create({
      model: "gemini-3.5-transcribe",
      input: [
        {
          type: "audio",
          data: rawAudio,
          mime_type: mimeType,
        },
        {
          type: "text",
          text: "Transcribe this voice note about a vehicle or mechanical problem accurately in plain text. Preserve vehicle makes, models, noises, dashboard warnings, and symptoms.",
        },
      ],
      store: false,
    });

    const transcript = transcription.output_text?.trim() ?? "";
    if (!transcript) {
      return jsonResponse(
        {
          error: "No speech was detected in the recording. Please try speaking clearly and retry.",
        },
        422,
      );
    }

    let recommendedService: string = "Other mechanical problems";
    let recommendedUrgency: string = "Normal";
    let summary = "";

    try {
      const classification = await clients.sharedAi.interactions.create({
        model: "gemini-helium",
        system_instruction:
          "You triage automotive breakdown descriptions into the single best matching service category and urgency level.",
        input: `Customer voice note transcript:\n"${transcript}"\n\nChoose the best matching service from: ${SERVICE_CATEGORIES.join(", ")}. Choose urgency from: ${URGENCY_LEVELS.join(", ")}. Provide a concise 1-sentence mechanic-ready summary.`,
        store: false,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: {
            type: "object",
            properties: {
              service: {
                type: "string",
                enum: [...SERVICE_CATEGORIES],
                description: "Best matching DEPANEH service category.",
              },
              urgency: {
                type: "string",
                enum: [...URGENCY_LEVELS],
                description: "Appropriate urgency level.",
              },
              summary: {
                type: "string",
                description: "Concise 1-sentence summary of the issue.",
              },
            },
            required: ["service", "urgency", "summary"],
          },
        },
      });

      const rawJson = classification.output_text?.trim();
      if (rawJson) {
        const parsed = JSON.parse(rawJson) as {
          service?: string;
          urgency?: string;
          summary?: string;
        };
        if (parsed.service && (SERVICE_CATEGORIES as readonly string[]).includes(parsed.service)) {
          recommendedService = parsed.service;
        }
        if (parsed.urgency && (URGENCY_LEVELS as readonly string[]).includes(parsed.urgency)) {
          recommendedUrgency = parsed.urgency;
        }
        if (typeof parsed.summary === "string") {
          summary = parsed.summary.trim();
        }
      }
    } catch (classifyErr) {
      console.error("Voice note classification error:", classifyErr);
    }

    return jsonResponse({
      transcript,
      recommendedService,
      recommendedUrgency,
      summary,
    });
  } catch (err) {
    console.error("Voice note transcription failed:", err);
    const message = err instanceof Error ? err.message : "Transcription request failed.";
    const status = /403|PERMISSION_DENIED/i.test(message)
      ? 403
      : /429|RESOURCE_EXHAUSTED/i.test(message)
        ? 429
        : 502;
    const clientMessage =
      status === 403
        ? "Voice transcription permission denied. Please check your API key in Settings > Secrets."
        : status === 429
          ? "Voice transcription quota reached. Please try again shortly."
          : "Unable to transcribe audio right now. Please try again or type the description.";
    return jsonResponse({ error: clientMessage }, status);
  }
}
