const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const MAX_AUDIO_BYTES = 8 * 1024 * 1024; // 8 MB
const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB

const ALLOWED_AUDIO_TYPES: Record<string, string> = {
  "audio/mpeg": "mp3",
  "audio/mp3": "mp3",
  "audio/wav": "wav",
  "audio/x-wav": "wav",
  "audio/ogg": "ogg",
  "audio/mp4": "m4a",
  "audio/aac": "aac",
};

const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    if (req.method !== "POST") {
      return new Response(
        JSON.stringify({ error: "Method not allowed" }),
        { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const contentType = req.headers.get("content-type") ?? "";
    if (!contentType.includes("multipart/form-data")) {
      return new Response(
        JSON.stringify({ error: "Expected multipart form data" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file");
    const kind = formData.get("kind") === "photo" ? "photo" : "music";

    if (!(file instanceof File)) {
      return new Response(
        JSON.stringify({ error: "Missing file" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const allowedTypes = kind === "photo" ? ALLOWED_IMAGE_TYPES : ALLOWED_AUDIO_TYPES;
    const maxBytes = kind === "photo" ? MAX_IMAGE_BYTES : MAX_AUDIO_BYTES;
    const folder = kind === "photo" ? "photos" : "music";
    const tooBigMessage =
      kind === "photo"
        ? "Image is too large (max 4 MB)."
        : "Audio file is too large (max 8 MB).";

    const ext = allowedTypes[file.type];
    if (!ext) {
      const msg =
        kind === "photo"
          ? "Unsupported image format. Use JPG, PNG or WebP."
          : "Unsupported audio format. Use MP3, WAV, OGG, M4A or AAC.";
      return new Response(
        JSON.stringify({ error: msg }),
        { status: 415, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (file.size > maxBytes) {
      return new Response(
        JSON.stringify({ error: tooBigMessage }),
        { status: 413, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceRoleKey) {
      return new Response(
        JSON.stringify({ error: "Server storage is not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const safeName =
      file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 60) || "file";
    const path = `${folder}/${crypto.randomUUID()}-${safeName}.${ext}`;

    const uploadRes = await fetch(
      `${supabaseUrl}/storage/v1/object/gift-media/${path}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${serviceRoleKey}`,
          "Content-Type": file.type,
          "x-upsert": "false",
        },
        body: bytes,
      }
    );

    if (!uploadRes.ok) {
      const detail = await uploadRes.text();
      console.error("Storage upload failed:", detail);
      return new Response(
        JSON.stringify({ error: "Failed to store the audio file" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const publicUrl = `${supabaseUrl}/storage/v1/object/public/gift-media/${path}`;
    return new Response(JSON.stringify({ url: publicUrl }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Upload failed" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
