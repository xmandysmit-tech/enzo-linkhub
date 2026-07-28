import { NextRequest, NextResponse } from "next/server";

// Ontvangt click/pageview events van src/lib/analytics.ts. Logt nu naar de
// server console; vervang de console.log later door een insert in Supabase
// (of stuur door naar een tool als Plausible) zonder de client-kant te raken.
export async function POST(req: NextRequest) {
  try {
    const event = await req.json();
    console.log("[analytics]", event);
  } catch {
    // negeer kapotte payloads, nooit de pagina blokkeren op tracking
  }
  return NextResponse.json({ ok: true });
}
