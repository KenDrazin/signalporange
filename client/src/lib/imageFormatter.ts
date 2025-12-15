/**
 * Image Formatter Utility
 * Automatically formats uploaded images to fit blog/project hero dimensions
 * Target: 1200x675 (16:9 aspect ratio)
 */

const TARGET_WIDTH = 1200;
const TARGET_HEIGHT = 675;
const TARGET_ASPECT = TARGET_WIDTH / TARGET_HEIGHT; // 16:9 = 1.777...

interface FormattedImageResult {
  blob: Blob;
  width: number;
  height: number;
}

function createImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", (error) => reject(error));
    image.src = url;
  });
}

/**
 * Extract dominant color from image for background matching
 */
function getDominantColor(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement
): string {
  // Sample colors from edges of the image
  const sampleCanvas = document.createElement("canvas");
  const sampleCtx = sampleCanvas.getContext("2d");
  if (!sampleCtx) return "#1a1a1a";

  const sampleSize = 50;
  sampleCanvas.width = sampleSize;
  sampleCanvas.height = sampleSize;

  // Draw scaled-down version for sampling
  sampleCtx.drawImage(image, 0, 0, sampleSize, sampleSize);
  const imageData = sampleCtx.getImageData(0, 0, sampleSize, sampleSize);
  const data = imageData.data;

  // Average edge colors
  let r = 0, g = 0, b = 0, count = 0;
  
  // Sample top and bottom edges
  for (let x = 0; x < sampleSize; x++) {
    // Top edge
    const topIdx = x * 4;
    r += data[topIdx];
    g += data[topIdx + 1];
    b += data[topIdx + 2];
    count++;
    
    // Bottom edge
    const bottomIdx = ((sampleSize - 1) * sampleSize + x) * 4;
    r += data[bottomIdx];
    g += data[bottomIdx + 1];
    b += data[bottomIdx + 2];
    count++;
  }

  // Sample left and right edges
  for (let y = 0; y < sampleSize; y++) {
    // Left edge
    const leftIdx = y * sampleSize * 4;
    r += data[leftIdx];
    g += data[leftIdx + 1];
    b += data[leftIdx + 2];
    count++;
    
    // Right edge
    const rightIdx = (y * sampleSize + sampleSize - 1) * 4;
    r += data[rightIdx];
    g += data[rightIdx + 1];
    b += data[rightIdx + 2];
    count++;
  }

  r = Math.round(r / count);
  g = Math.round(g / count);
  b = Math.round(b / count);

  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Create a blurred background from the image
 */
function drawBlurredBackground(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number
): void {
  // Draw the image scaled to cover the entire canvas
  const imgAspect = image.width / image.height;
  const canvasAspect = width / height;
  
  let drawWidth, drawHeight, drawX, drawY;
  
  if (imgAspect > canvasAspect) {
    // Image is wider - fit height, crop width
    drawHeight = height;
    drawWidth = height * imgAspect;
    drawX = (width - drawWidth) / 2;
    drawY = 0;
  } else {
    // Image is taller - fit width, crop height
    drawWidth = width;
    drawHeight = width / imgAspect;
    drawX = 0;
    drawY = (height - drawHeight) / 2;
  }
  
  // Draw blurred background
  ctx.filter = "blur(30px) saturate(1.2)";
  ctx.drawImage(image, drawX - 20, drawY - 20, drawWidth + 40, drawHeight + 40);
  ctx.filter = "none";
  
  // Add dark overlay for better contrast
  ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
  ctx.fillRect(0, 0, width, height);
}

/**
 * Format image to target dimensions with smart cropping or background fill
 */
export async function formatImageForBlog(
  imageFile: File | Blob
): Promise<FormattedImageResult> {
  // Create object URL for the file
  const imageUrl = URL.createObjectURL(imageFile);
  
  try {
    const image = await createImage(imageUrl);
    
    const canvas = document.createElement("canvas");
    canvas.width = TARGET_WIDTH;
    canvas.height = TARGET_HEIGHT;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Failed to get canvas context");
    }
    
    const imgAspect = image.width / image.height;
    
    // Check if image aspect ratio is close enough to target (within 10%)
    const aspectDiff = Math.abs(imgAspect - TARGET_ASPECT) / TARGET_ASPECT;
    
    if (aspectDiff < 0.15) {
      // Aspect ratio is close enough - just crop to fit
      ctx.drawImage(image, 0, 0, TARGET_WIDTH, TARGET_HEIGHT);
    } else if (imgAspect > TARGET_ASPECT) {
      // Image is wider than target - crop sides or fit with letterbox
      // For wide images, we'll crop to center
      const scale = TARGET_HEIGHT / image.height;
      const scaledWidth = image.width * scale;
      const offsetX = (TARGET_WIDTH - scaledWidth) / 2;
      
      if (scaledWidth >= TARGET_WIDTH) {
        // Image is wide enough - center crop
        ctx.drawImage(image, offsetX, 0, scaledWidth, TARGET_HEIGHT);
      } else {
        // Image is too narrow after scaling - add blurred background
        drawBlurredBackground(ctx, image, TARGET_WIDTH, TARGET_HEIGHT);
        ctx.drawImage(image, offsetX, 0, scaledWidth, TARGET_HEIGHT);
      }
    } else {
      // Image is taller than target - may need pillarbox (side bars)
      const scale = TARGET_WIDTH / image.width;
      const scaledHeight = image.height * scale;
      
      if (scaledHeight >= TARGET_HEIGHT) {
        // Image is tall enough - center crop
        const offsetY = (TARGET_HEIGHT - scaledHeight) / 2;
        ctx.drawImage(image, 0, offsetY, TARGET_WIDTH, scaledHeight);
      } else {
        // Image is too short after scaling - add blurred background
        drawBlurredBackground(ctx, image, TARGET_WIDTH, TARGET_HEIGHT);
        const offsetY = (TARGET_HEIGHT - scaledHeight) / 2;
        ctx.drawImage(image, 0, offsetY, TARGET_WIDTH, scaledHeight);
      }
    }
    
    // Convert to blob
    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve({
              blob,
              width: TARGET_WIDTH,
              height: TARGET_HEIGHT,
            });
          } else {
            reject(new Error("Failed to create image blob"));
          }
        },
        "image/jpeg",
        0.92
      );
    });
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}

/**
 * Format image from URL
 */
export async function formatImageFromUrl(
  imageUrl: string
): Promise<FormattedImageResult> {
  try {
    const image = await createImage(imageUrl);
    
    const canvas = document.createElement("canvas");
    canvas.width = TARGET_WIDTH;
    canvas.height = TARGET_HEIGHT;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Failed to get canvas context");
    }
    
    const imgAspect = image.width / image.height;
    const aspectDiff = Math.abs(imgAspect - TARGET_ASPECT) / TARGET_ASPECT;
    
    if (aspectDiff < 0.15) {
      ctx.drawImage(image, 0, 0, TARGET_WIDTH, TARGET_HEIGHT);
    } else if (imgAspect > TARGET_ASPECT) {
      const scale = TARGET_HEIGHT / image.height;
      const scaledWidth = image.width * scale;
      const offsetX = (TARGET_WIDTH - scaledWidth) / 2;
      
      if (scaledWidth >= TARGET_WIDTH) {
        ctx.drawImage(image, offsetX, 0, scaledWidth, TARGET_HEIGHT);
      } else {
        drawBlurredBackground(ctx, image, TARGET_WIDTH, TARGET_HEIGHT);
        ctx.drawImage(image, offsetX, 0, scaledWidth, TARGET_HEIGHT);
      }
    } else {
      const scale = TARGET_WIDTH / image.width;
      const scaledHeight = image.height * scale;
      
      if (scaledHeight >= TARGET_HEIGHT) {
        const offsetY = (TARGET_HEIGHT - scaledHeight) / 2;
        ctx.drawImage(image, 0, offsetY, TARGET_WIDTH, scaledHeight);
      } else {
        drawBlurredBackground(ctx, image, TARGET_WIDTH, TARGET_HEIGHT);
        const offsetY = (TARGET_HEIGHT - scaledHeight) / 2;
        ctx.drawImage(image, 0, offsetY, TARGET_WIDTH, scaledHeight);
      }
    }
    
    return new Promise((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve({
              blob,
              width: TARGET_WIDTH,
              height: TARGET_HEIGHT,
            });
          } else {
            reject(new Error("Failed to create image blob"));
          }
        },
        "image/jpeg",
        0.92
      );
    });
  } catch (error) {
    throw new Error(`Failed to format image from URL: ${error}`);
  }
}
