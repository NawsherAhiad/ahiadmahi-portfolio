import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import sharp from "sharp";
import { authorized, login } from "@/lib/auth";
import { defaults } from "@/lib/portfolio";
import { save, putFile } from "@/lib/store";
import { validate } from "@/lib/model";

const error = (message: string, status = 400) =>
  Response.json({ message }, { status });
export async function POST(req: NextRequest) {
  if (
    req.headers.get("origin") !== req.nextUrl.origin ||
    req.headers.get("x-editor") !== "1"
  )
    return error("Invalid origin", 403);
  const action = req.nextUrl.searchParams.get("action");
  const length = Number(req.headers.get("content-length"));
  if (!length || length > (action === "upload" ? 4000000 : 1000000))
    return error("File or page data too large.", 413);
  if (action === "login") {
    if (length > 512 || !(await login(await req.text()))) {
      await new Promise((resolve) => setTimeout(resolve, 750));
      return error("Check your admin password.", 401);
    }
    return Response.json({});
  }
  if (!(await authorized())) return error("Please sign in again.", 401);
  if (action === "logout") {
    (await cookies()).delete("portfolio_session");
    return Response.json({});
  }
  if (action === "upload") {
    let bytes = Buffer.from(await req.arrayBuffer());
    const pdf = req.headers.get("content-type") === "application/pdf";
    if (pdf) {
      if (bytes.subarray(0, 5).toString() !== "%PDF-")
        return error("Invalid PDF.");
    } else {
      try {
        const image = sharp(bytes, { limitInputPixels: 40000000 });
        if (!["jpeg", "webp", "png"].includes((await image.metadata()).format))
          return error("Use JPEG, PNG or WebP.");
        bytes = Buffer.from(
          await image
            .rotate()
            .resize({
              width: 2200,
              height: 2200,
              fit: "inside",
              withoutEnlargement: true,
            })
            .webp({ quality: 88 })
            .toBuffer(),
        );
      } catch {
        return error("Choose a valid JPEG, PNG or WebP under 40 megapixels.");
      }
    }
    const id = crypto.randomUUID() + (pdf ? ".pdf" : ".webp");
    await putFile(id, bytes);
    return Response.json({ url: "/media/" + id });
  }
  if (action !== "save") return error("Unknown request.");
  let content, version;
  try {
    const body = await req.json();
    version = body.version;
    if (!Number.isSafeInteger(version) || version < 0) throw Error();
    content = validate(body.content, defaults());
  } catch {
    return error(
      "Check the fields and links. External links must start with https://.",
    );
  }
  if (!(await save(content, version)))
    return error(
      "Another tab published changes. Reload before editing again.",
      409,
    );
  return Response.json({ version: version + 1 });
}
