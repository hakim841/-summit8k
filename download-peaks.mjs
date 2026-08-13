import fs from "fs";
import path from "path";

const peaks = [
  ["everest", "Mount Everest"],
  ["k2", "K2 mountain"],
  ["kangchenjunga", "Kangchenjunga mountain"],
  ["lhotse", "Lhotse mountain"],
  ["makalu", "Makalu mountain"],
  ["cho-oyu", "Cho Oyu mountain"],
  ["dhaulagiri", "Dhaulagiri mountain"],
  ["manaslu", "Manaslu mountain"],
  ["nanga-parbat", "Nanga Parbat mountain"],
  ["annapurna", "Annapurna I mountain"],
  ["gasherbrum-i", "Gasherbrum I mountain"],
  ["broad-peak", "Broad Peak mountain"],
  ["gasherbrum-ii", "Gasherbrum II mountain"],
  ["shishapangma", "Shishapangma mountain"],
];

const outputDir = path.join(process.cwd(), "public", "peaks");

fs.mkdirSync(outputDir, { recursive: true });

async function searchPeak(query) {
  const api =
    "https://commons.wikimedia.org/w/api.php?" +
    new URLSearchParams({
      action: "query",
      generator: "search",
      gsrsearch: `${query} mountain`,
      gsrnamespace: "6",
      gsrlimit: "20",
      prop: "imageinfo",
      iiprop: "url|size|mime",
      format: "json",
      origin: "*",
    });

  const response = await fetch(api);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();

  if (!data.query?.pages) {
    return null;
  }

  const images = Object.values(data.query.pages)
    .filter((page) => page.imageinfo?.[0])
    .map((page) => ({
      title: page.title,
      ...page.imageinfo[0],
    }))
    .filter(
      (image) =>
        image.url &&
        image.width &&
        image.height &&
        image.width >= 2000 &&
        image.height >= 1200 &&
        ["image/jpeg", "image/png"].includes(image.mime)
    );

  if (!images.length) {
    return null;
  }

  images.sort(
    (a, b) =>
      b.width * b.height - a.width * a.height
  );

  return images[0];
}

for (const [filename, query] of peaks) {
  console.log(`\n🏔️ ${query}`);

  try {
    const image = await searchPeak(query);

    if (!image) {
      console.log("❌ Nessuna immagine grande trovata");
      continue;
    }

    console.log(`📸 ${image.title}`);
    console.log(`📐 ${image.width} × ${image.height}`);

    const response = await fetch(image.url);

    if (!response.ok) {
      console.log(`❌ Download fallito: HTTP ${response.status}`);
      continue;
    }

    const buffer = Buffer.from(await response.arrayBuffer());

    const filePath = path.join(outputDir, `${filename}.jpg`);

    fs.writeFileSync(filePath, buffer);

    console.log(`✅ Salvata: ${filePath}`);
  } catch (error) {
    console.log(`❌ Errore: ${error.message}`);
  }
}

console.log("\n🔥 DOWNLOAD COMPLETATO.");