import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/translate
 * Body: { texts: string[], targetLang: string }
 * Returns: { translations: string[] }
 *
 * Batches all strings into a single Google Translate request using
 * a newline separator, then splits the result back. This means
 * 1 HTTP round-trip per API call instead of 1 per string.
 */
export async function POST(req: NextRequest) {
  try {
    const { texts, targetLang, sourceLang = "en" } = await req.json();

    if (!Array.isArray(texts) || !targetLang) {
      return NextResponse.json(
        { error: "Missing texts or targetLang" },
        { status: 400 }
      );
    }

    if (targetLang === sourceLang) {
      return NextResponse.json({ translations: texts });
    }

    const translations = await translateBatch(texts, sourceLang, targetLang);
    return NextResponse.json({ translations });
  } catch (error) {
    console.error("Translation error:", error);
    return NextResponse.json(
      { error: "Translation failed" },
      { status: 500 }
    );
  }
}

const SEPARATOR = "\n\n⸻\n\n"; // unique separator unlikely in real text

async function translateBatch(
  texts: string[],
  from: string,
  to: string
): Promise<string[]> {
  if (texts.length === 0) return [];

  // Join all texts with separator → single request
  const joined = texts.join(SEPARATOR);

  // Google has a ~5000 char URL limit; if too long, split into sub-batches
  if (joined.length > 3500) {
    const mid = Math.ceil(texts.length / 2);
    const [a, b] = await Promise.all([
      translateBatch(texts.slice(0, mid), from, to),
      translateBatch(texts.slice(mid), from, to),
    ]);
    return [...a, ...b];
  }

  try {
    const url = new URL(
      "https://translate.googleapis.com/translate_a/single"
    );
    url.searchParams.set("client", "gtx");
    url.searchParams.set("sl", from);
    url.searchParams.set("tl", to);
    url.searchParams.set("dt", "t");
    url.searchParams.set("q", joined);

    const res = await fetch(url.toString(), {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });

    if (!res.ok) return texts;

    const data = await res.json();

    // Reassemble full translated string from segments
    let full = "";
    if (data?.[0]) {
      for (const segment of data[0]) {
        if (segment?.[0]) full += segment[0];
      }
    }

    if (!full) return texts;

    // Split back using separator (Google may slightly alter it)
    // Try exact first, then fuzzy
    let parts = full.split(SEPARATOR);
    if (parts.length !== texts.length) {
      // Fuzzy: strip whitespace around separator chars
      parts = full.split(/\s*⸻\s*/);
    }

    if (parts.length === texts.length) {
      return parts.map((p) => p.trim());
    }

    // Fallback: if separator approach failed, translate individually
    return Promise.all(texts.map((t) => translateOne(t, from, to)));
  } catch {
    return texts;
  }
}

async function translateOne(
  text: string,
  from: string,
  to: string
): Promise<string> {
  if (!text.trim()) return text;

  try {
    const url = new URL(
      "https://translate.googleapis.com/translate_a/single"
    );
    url.searchParams.set("client", "gtx");
    url.searchParams.set("sl", from);
    url.searchParams.set("tl", to);
    url.searchParams.set("dt", "t");
    url.searchParams.set("q", text);

    const res = await fetch(url.toString(), {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });

    if (!res.ok) return text;

    const data = await res.json();

    let translated = "";
    if (data?.[0]) {
      for (const segment of data[0]) {
        if (segment?.[0]) translated += segment[0];
      }
    }

    return translated || text;
  } catch {
    return text;
  }
}
