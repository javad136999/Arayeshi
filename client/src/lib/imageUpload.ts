export const MAX_PRODUCT_IMAGE_BYTES = 1024 * 1024;
export const MAX_PRODUCT_IMAGE_EDGE = 1400;

function canvasBlob(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error("تبدیل تصویر انجام نشد"))), "image/webp", quality);
  });
}

export async function optimizeProductImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/")) throw new Error("فقط فایل تصویری مجاز است");
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_PRODUCT_IMAGE_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("امکان آماده‌سازی تصویر وجود ندارد");
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  let quality = 0.8;
  let blob = await canvasBlob(canvas, quality);
  while (blob.size > MAX_PRODUCT_IMAGE_BYTES && quality > 0.45) {
    quality -= 0.1;
    blob = await canvasBlob(canvas, quality);
  }
  if (blob.size > MAX_PRODUCT_IMAGE_BYTES) throw new Error("حجم تصویر پس از فشرده‌سازی هنوز بیشتر از ۱ مگابایت است");
  const baseName = file.name.replace(/\.[^.]+$/, "") || "product-image";
  return new File([blob], `${baseName}.webp`, { type: "image/webp", lastModified: Date.now() });
}
