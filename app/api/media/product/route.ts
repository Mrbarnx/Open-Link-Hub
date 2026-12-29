import { getR2Binding } from "../../../../lib/runtime-env";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("v") ?? "";
  if (!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(id)) {
    return new Response(null, { status: 404 });
  }
  const image = await getR2Binding().get("products/" + id);
  const type = image?.httpMetadata?.contentType;
  if (!image || !type || !["image/jpeg", "image/png", "image/webp"].includes(type)) {
    return new Response(null, { status: 404 });
  }
  return new Response(image.body, {
    headers: { "Content-Type": type, "X-Content-Type-Options": "nosniff", "Cache-Control": "private, no-store" },
  });
}
