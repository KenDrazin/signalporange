import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BRAND_COLOR = '#FF6A00';
const DARK_BG = '#1a1a1a';

async function createBrandedOGImage() {
  const inputPath = path.join(__dirname, '../attached_assets/stock_images/ai_productivity_tech_f4ed841d.jpg');
  const outputPath = path.join(__dirname, '../client/public/og-ai-productivity.jpg');

  const width = 1200;
  const height = 630;

  const svgOverlay = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="darkGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:rgba(0,0,0,0.3)"/>
          <stop offset="50%" style="stop-color:rgba(0,0,0,0.5)"/>
          <stop offset="100%" style="stop-color:rgba(0,0,0,0.85)"/>
        </linearGradient>
      </defs>
      
      <!-- Dark gradient overlay -->
      <rect width="100%" height="100%" fill="url(#darkGradient)"/>
      
      <!-- Orange accent bar at top -->
      <rect x="0" y="0" width="100%" height="6" fill="${BRAND_COLOR}"/>
      
      <!-- Signal Orange logo/text area -->
      <text x="60" y="70" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="700" fill="${BRAND_COLOR}">
        SIGNAL ORANGE
      </text>
      
      <!-- Main title -->
      <text x="60" y="420" font-family="system-ui, -apple-system, sans-serif" font-size="56" font-weight="800" fill="white">
        AI for Everyday
      </text>
      <text x="60" y="490" font-family="system-ui, -apple-system, sans-serif" font-size="56" font-weight="800" fill="white">
        Productivity
      </text>
      
      <!-- Subtitle -->
      <text x="60" y="550" font-family="system-ui, -apple-system, sans-serif" font-size="26" fill="rgba(255,255,255,0.85)">
        50 Ready-to-Use Prompts for ChatGPT, Claude &amp; Gemini
      </text>
      
      <!-- Price badge -->
      <rect x="60" y="570" width="100" height="36" rx="4" fill="${BRAND_COLOR}"/>
      <text x="110" y="595" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="white" text-anchor="middle">
        $19.99
      </text>
    </svg>
  `;

  try {
    await sharp(inputPath)
      .resize(width, height, { fit: 'cover', position: 'center' })
      .composite([
        {
          input: Buffer.from(svgOverlay),
          top: 0,
          left: 0,
        },
      ])
      .jpeg({ quality: 90 })
      .toFile(outputPath);

    console.log('Branded OG image created successfully:', outputPath);
  } catch (error) {
    console.error('Error creating branded OG image:', error);
    process.exit(1);
  }
}

createBrandedOGImage();
