import { getFile } from "@/lib/store";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!/^[a-f0-9-]{36}\.(webp|pdf)$/.test(id))
    return new Response(null, { status: 404 });
  const data = await getFile(id);
  if (!data) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": id.endsWith(".pdf") ? "application/pdf" : "image/webp",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "sandbox",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
