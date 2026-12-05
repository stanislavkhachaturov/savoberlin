/**
 * Скачивает фотографии с Unsplash/Pexels (или берёт локальные файлы),
 * кропает под нужные пропорции, конвертирует в WebP и генерирует
 * src/lib/images.generated.ts с размерами и blur-заглушками.
 *
 * Запуск: pnpm assets
 */
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_DIR = path.join(ROOT, "public", "images");
const MANIFEST = path.join(ROOT, "src", "lib", "images.generated.ts");

/**
 * name -> источник:
 *  { id, width, ratio, position? } — Unsplash photo-{id}
 *  { url, width, ratio, position? } — прямой URL (Pexels и т.п.)
 *  { local: true } — уже лежащий public/images/{name}.webp
 *  { file, width, ratio, position? } — локальный файл-источник (jpg/png)
 */
const SOURCES = {
  hero: { id: "1743348717569-ccd2c1d09d6e", width: 2200, ratio: 16 / 9 },
  roofs: { id: "1707049709216-8d474af00f12", width: 2000, ratio: 16 / 7 },

  // Фото заказчика — не перекачивать
  "service-entruempelung": { local: true },
  "service-umzug": { local: true },
  "service-rueckbau": { id: "1634586648651-f1fb9ec10d90", width: 1400, ratio: 4 / 3 },
  // Aleksander Dumała / Pexels: https://www.pexels.com/photo/24595769/
  "service-gartenpflege": { local: true },

  // Доп. кадры для страниц услуг (Pexels / Unsplash, лицензии free-to-use)
  // Европейский / берлинский вид: гладко выбритые европейцы или только предметы / руки
  "entruempelung-2": {
    url: "https://images.pexels.com/photos/4246121/pexels-photo-4246121.jpeg",
    width: 1400,
    ratio: 4 / 3,
  },
  "entruempelung-3": {
    url: "https://images.pexels.com/photos/4569338/pexels-photo-4569338.jpeg",
    width: 1400,
    ratio: 4 / 3,
  },
  "umzug-2": {
    url: "https://images.pexels.com/photos/4246261/pexels-photo-4246261.jpeg",
    width: 1400,
    ratio: 4 / 3,
  },
  "umzug-3": {
    url: "https://images.pexels.com/photos/5025512/pexels-photo-5025512.jpeg",
    width: 1400,
    ratio: 4 / 3,
  },
  "rueckbau-2": {
    url: "https://images.pexels.com/photos/6473982/pexels-photo-6473982.jpeg",
    width: 1400,
    ratio: 4 / 3,
  },
  "rueckbau-3": {
    url: "https://images.pexels.com/photos/713297/pexels-photo-713297.jpeg",
    width: 1400,
    ratio: 4 / 3,
  },
  "gartenpflege-2": {
    url: "https://images.pexels.com/photos/7728082/pexels-photo-7728082.jpeg",
    width: 1400,
    ratio: 4 / 3,
  },
  "gartenpflege-3": {
    id: "1416879595882-3373a0480b5b",
    width: 1400,
    ratio: 4 / 3,
  },

  vorher: { local: true },
  nachher: { local: true },
  vorher2: { local: true },
  nachher2: { local: true },
};

async function downloadUnsplash(id) {
  const res = await fetch(`https://images.unsplash.com/photo-${id}?w=2400&q=85&fm=jpg`, {
    headers: { "user-agent": "curl/8.7.1" },
  });
  if (!res.ok) throw new Error(`unsplash ${id}: HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function downloadUrl(url) {
  const res = await fetch(`${url}?auto=compress&cs=tinysrgb&w=2400`, {
    headers: { "user-agent": "Mozilla/5.0" },
  });
  if (!res.ok) {
    // retry without query if already has params
    const retry = await fetch(url, { headers: { "user-agent": "Mozilla/5.0" } });
    if (!retry.ok) throw new Error(`url ${url}: HTTP ${retry.status}`);
    return Buffer.from(await retry.arrayBuffer());
  }
  return Buffer.from(await res.arrayBuffer());
}

async function processBuffer(raw, outFile, width, ratio, position = "attention") {
  const height = Math.round(width / ratio);

  await sharp(raw)
    .resize(width, height, { fit: "cover", position })
    .webp({ quality: 80 })
    .toFile(outFile);

  const blur = await sharp(raw)
    .resize(24, Math.max(1, Math.round(24 / ratio)), { fit: "cover", position })
    .blur(1.2)
    .webp({ quality: 40 })
    .toBuffer();

  return {
    src: `/images/${path.basename(outFile)}`,
    width,
    height,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
  };
}

async function processLocalWebp(outFile) {
  const meta = await sharp(outFile).metadata();
  const width = meta.width;
  const height = meta.height;
  const ratio = width / height;
  const blur = await sharp(outFile)
    .resize(24, Math.max(1, Math.round(24 / ratio)), { fit: "inside" })
    .blur(1.2)
    .webp({ quality: 40 })
    .toBuffer();

  return {
    src: `/images/${path.basename(outFile)}`,
    width,
    height,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
  };
}

await fs.mkdir(OUT_DIR, { recursive: true });
await fs.mkdir(path.dirname(MANIFEST), { recursive: true });

const manifest = {};

for (const [name, source] of Object.entries(SOURCES)) {
  const outFile = path.join(OUT_DIR, `${name}.webp`);

  if (source.local) {
    manifest[name] = await processLocalWebp(outFile);
    console.log(`✓ ${name} ${manifest[name].width}×${manifest[name].height} (local)`);
    continue;
  }

  let raw;
  if (source.file) {
    raw = await fs.readFile(path.resolve(ROOT, source.file));
  } else if (source.url) {
    raw = await downloadUrl(source.url);
  } else {
    raw = await downloadUnsplash(source.id);
  }

  const { width, ratio, position = "attention" } = source;
  manifest[name] = await processBuffer(raw, outFile, width, ratio, position);
  console.log(`✓ ${name} ${manifest[name].width}×${manifest[name].height}`);
}

const body = `// Сгенерировано автоматически: pnpm assets. Не редактировать вручную.
// vor/nachher и часть сервисных — локальные фото заказчика; остальные — Unsplash / Pexels.

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
};

export const images = ${JSON.stringify(manifest, null, 2)} satisfies Record<string, SiteImage>;

export type ImageName = keyof typeof images;
`;

await fs.writeFile(MANIFEST, body, "utf8");
console.log(`\nМанифест: ${path.relative(ROOT, MANIFEST)}`);
