/**
 * Image Management Utility
 * Handles DALL-E 3 integration with fallback SVG placeholder generation
 * Implements IndexedDB caching for offline access
 */

const CACHE_DB_NAME = "hazard-mapper-images";
const CACHE_STORE_NAME = "generated-images";

export interface CachedImage {
  id: string;
  url: string;
  prompt: string;
  source: "dalle3" | "fallback" | "placeholder";
  timestamp: number;
  blob?: Blob;
}

// Initialize IndexedDB
export async function initImageCache(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(CACHE_DB_NAME, 1);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(CACHE_STORE_NAME)) {
        db.createObjectStore(CACHE_STORE_NAME, { keyPath: "id" });
      }
    };
  });
}

// Get image from cache
export async function getCachedImage(id: string): Promise<CachedImage | null> {
  try {
    const db = await initImageCache();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(CACHE_STORE_NAME, "readonly");
      const store = transaction.objectStore(CACHE_STORE_NAME);
      const request = store.get(id);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result || null);
    });
  } catch (error) {
    console.error("Error getting cached image:", error);
    return null;
  }
}

// Cache image
export async function cacheImage(image: CachedImage): Promise<void> {
  try {
    const db = await initImageCache();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(CACHE_STORE_NAME, "readwrite");
      const store = transaction.objectStore(CACHE_STORE_NAME);
      const request = store.put(image);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve();
    });
  } catch (error) {
    console.error("Error caching image:", error);
  }
}

// Generate image via API or get cached version
export async function generateOrGetImage(
  prompt: string,
  id: string = prompt.slice(0, 10)
): Promise<CachedImage> {
  try {
    // Try to get from cache first
    const cached = await getCachedImage(id);
    if (cached) {
      console.log(`[Image Cache] Hit for: ${id}`);
      return cached;
    }

    console.log(`[Image Generation] Generating for: ${id}`);

    // Call backend API
    const response = await fetch("/api/generate-image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, size: "1024x1024" }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const data = await response.json();

    const cachedImage: CachedImage = {
      id,
      url: data.url,
      prompt,
      source: data.source,
      timestamp: Date.now(),
    };

    // Cache the result
    await cacheImage(cachedImage);

    return cachedImage;
  } catch (error) {
    console.error("Error generating image:", error);

    // Return fallback
    return {
      id,
      url: generatePlaceholderSVG(prompt),
      prompt,
      source: "placeholder",
      timestamp: Date.now(),
    };
  }
}

// Generate SVG placeholder
export function generatePlaceholderSVG(
  text: string = "LifeTrace+",
  width: number = 1024,
  height: number = 768
): string {
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad-${Date.now()}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#0a0e27;stop-opacity:1" />
          <stop offset="50%" style="stop-color:#1a1a3e;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#0f3460;stop-opacity:1" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Background -->
      <rect width="${width}" height="${height}" fill="url(#grad-${Date.now()})"/>
      
      <!-- Animated circles -->
      <circle cx="${width * 0.25}" cy="${height * 0.3}" r="120" fill="#00f0ff" opacity="0.1" filter="url(#glow)"/>
      <circle cx="${width * 0.75}" cy="${height * 0.7}" r="150" fill="#00f0ff" opacity="0.08"/>
      <circle cx="${width * 0.5}" cy="${height * 0.5}" r="180" fill="#00ff88" opacity="0.05"/>
      
      <!-- Grid pattern -->
      <g stroke="#00f0ff" stroke-width="1" opacity="0.1">
        ${Array.from({ length: 10 })
          .map((_, i) => `<line x1="0" y1="${(i * height) / 10}" x2="${width}" y2="${(i * height) / 10}" />`)
          .join("")}
        ${Array.from({ length: 14 })
          .map((_, i) => `<line x1="${(i * width) / 14}" y1="0" x2="${(i * width) / 14}" y2="${height}" />`)
          .join("")}
      </g>
      
      <!-- Title -->
      <text x="${width / 2}" y="${height / 2 - 60}" font-family="Arial, sans-serif" font-size="64" font-weight="bold" fill="#00f0ff" text-anchor="middle" filter="url(#glow)">
        ${("\n")[0]}
      </text>
      
      <!-- Subtitle -->
      <text x="${width / 2}" y="${height / 2 + 40}" font-family="Arial, sans-serif" font-size="20" fill="#00ff88" text-anchor="middle">
        LifeTrace+ GIS Hazard Mapping System
      </text>
      
      <!-- Bottom text -->
      <text x="${width / 2}" y="${height - 30}" font-family="Arial, sans-serif" font-size="12" fill="#888" text-anchor="middle">
        Powered by AI | Offline-First | Disaster Response
      </text>
    </svg>
  `;

  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

// Fetch demo images
export async function getDemoImages(): Promise<any[]> {
  try {
    const response = await fetch("/api/demo-images");
    if (!response.ok) throw new Error("Failed to fetch demo images");
    return await response.json();
  } catch (error) {
    console.error("Error fetching demo images:", error);
    return [];
  }
}

// Pre-cache critical images
export async function precacheImages(prompts: string[]): Promise<void> {
  console.log(`[Image Cache] Pre-caching ${prompts.length} images...`);
  for (const prompt of prompts) {
    try {
      await generateOrGetImage(prompt);
    } catch (error) {
      console.error(`Failed to pre-cache: ${prompt}`, error);
    }
  }
}
