import { del } from "@vercel/blob";
import fs from "fs/promises";
import path from "path";
import { db } from "@/lib/db";
import { isR2Configured, isR2Url, deleteFromR2 } from "@/lib/r2";

/**
 * Ensures every published/draft ProductCategory has a matching editable row in Product
 * so all catalogue items can be managed and re-imaged from /admin/products.
 */
export async function syncMissingProductsFromCategories(): Promise<void> {
  try {
    const [categories, existingProducts] = await Promise.all([
      (db as any).productCategory.findMany({
        where: { deletedAt: null },
      }),
      (db as any).product.findMany({
        select: { code: true },
      }),
    ]);

    const existingCodes = new Set(existingProducts.map((p: { code: string }) => p.code));
    const missing = categories.filter((c: any) => !existingCodes.has(c.code));

    if (missing.length === 0) return;

    await Promise.all(
      missing.map((cat: any) => {
        const includes =
          Array.isArray(cat.productFamilies) && cat.productFamilies.length > 0
            ? cat.productFamilies
            : [cat.title];
        const imageUrl = cat.image || null;
        const isPlaceholder = !imageUrl || imageUrl.startsWith("/placeholders/");

        return (db as any).product.upsert({
          where: { code: cat.code },
          update: {},
          create: {
            code: cat.code,
            title: cat.title,
            description: cat.description,
            includes,
            category: cat.groupLabel || "Electrical",
            subcategoryGroup: cat.groupLabel || cat.group || "General",
            sortOrder: cat.sortOrder || 0,
            status: cat.status === "PUBLISHED" ? "PUBLISHED" : "ARCHIVED",
            imageUrl,
            imageAlt: cat.imageAlt || `${cat.title} (${cat.code})`,
            isPlaceholder,
          },
        });
      })
    );
  } catch (err) {
    console.error("Failed to sync missing products from ProductCategory:", err);
  }
}

/**
 * Deletes a previously uploaded product image (Cloudflare R2, Vercel Blob, or local /uploads/ storage).
 */
export async function cleanupUploadedProductImage(imageUrl?: string | null): Promise<void> {
  if (!imageUrl) return;

  if (isR2Configured() && isR2Url(imageUrl)) {
    try {
      await deleteFromR2(imageUrl);
    } catch (err) {
      console.error("Failed to delete Cloudflare R2 image:", err);
    }
    return;
  }

  if (imageUrl.includes("public.blob.vercel-storage.com")) {
    try {
      await del(imageUrl);
    } catch (err) {
      console.error("Failed to delete Vercel Blob image:", err);
    }
    return;
  }

  if (imageUrl.startsWith("/uploads/") || imageUrl.startsWith("/api/uploads/")) {
    const relativePath = imageUrl.replace(/^\/api\/uploads\//, "uploads/").replace(/^\//, "");
    const uploadsRoot = path.resolve(process.cwd(), "public", "uploads");
    const filePath = path.resolve(process.cwd(), "public", relativePath);
    if (filePath.startsWith(`${uploadsRoot}${path.sep}`)) {
      try {
        await fs.unlink(filePath);
      } catch {
        // Ignore if already removed
      }
    }
  }
}

