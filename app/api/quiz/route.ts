import { lessons } from "@/lib/curriculum";
import { addAttempt } from "@/lib/mongodb";
import { validateSubmission } from "@/lib/submission";

export const runtime = "nodejs";
const maxBytes = 512;

const respond = (status: number) =>
  Response.json(
    { ok: status === 200 },
    {
      status,
      headers: { "Cache-Control": "no-store" },
    },
  );

async function readSmallBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const buffer = new Uint8Array(maxBytes);
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (size + value.length > maxBytes) {
        await reader.cancel();
        return null;
      }
      buffer.set(value, size);
      size += value.length;
    }
    return JSON.parse(new TextDecoder().decode(buffer.subarray(0, size))) as unknown;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) return respond(503);
  const origin = request.headers.get("origin");
  // Next can use an internal host for request.url. Compare the browser origin
  // with the actual HTTP host, including a local development port.
  const host = request.headers.get("host")?.toLowerCase();
  if (!host || !origin) return respond(403);
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(:[0-9]+)?$/.test(host);
  if (origin !== "https://" + host && !(local && origin === "http://" + host)) return respond(403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json")
    return respond(415);
  if (Number(request.headers.get("content-length")) > maxBytes) return respond(413);
  const body = validateSubmission(await readSmallBody(request), lessons);
  if (!body) return respond(400);
  try {
    await addAttempt(uri, body);
    return respond(200);
  } catch {
    // Do not include driver errors, credentials, URLs or the submitted payload in logs.
    return respond(503);
  }
}
