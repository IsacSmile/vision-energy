import { NextResponse } from "next/server";
import { db } from "@/lib/db";

/**
 * Serves category images stored as base64 data URIs in the database
 * as binary responses so large images are never embedded inline in ISR pages.
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> | { slug: string } }
) {
  try {
    const resolved =
      typeof (context.params as any)?.then === "function"
        ? await context.params
        : (context.params as { slug: string });
    const slug = resolved?.slug;
    if (!slug) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const category = await db.productCategory.findFirst({
      where: { slug, deletedAt: null },
      select: { image: true },
    });

    const image = category?.image;
    if (!image) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const match = image.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) {
      return NextResponse.redirect(
        image.startsWith("http") || image.startsWith("/")
          ? image
          : `/${image}`
      );
    }

    const contentType = match[1];
    const buffer = Buffer.from(match[2], "base64");

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600, s-maxage=86400",
      },
    });
  } catch (err) {
    console.error("Failed to serve product category image:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}

