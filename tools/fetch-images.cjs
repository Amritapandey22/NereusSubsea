// Downloads Pexels photos (Pexels License) resized/cropped and re-encodes to WebP.
const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

const out = path.resolve(__dirname, "../public/media");
const ports = {
  singapore: 34358845, uae: 36176849, malaysia: 18208295, thailand: 37078122, "sri-lanka": 34883126,
  "south-korea": 20663210, china: 34808343, bahrain: 39483591, brazil: 36593914, belgium: 32265411,
  egypt: 16574945, gibraltar: 40401317, panama: 2906490, philippines: 38429634, "saudi-arabia": 13409734,
  spain: 25381526, italy: 10666151, oman: 36254459, "canary-islands": 36100973, turkey: 38251065,
  uk: 17980933, usa: 28057311, algeciras: 40401312, "south-africa": 4606404, mozambique: 18524882,
  argentina: 34993431, "hong-kong": 10726227, japan: 23023918, peru: 27940910, "las-palmas": 38458554,
  india: 17504476, bangladesh: 5371147, namibia: 5485558, rotterdam: 31688194,
};
const services = {
  maintenance: 3098965, repair: 15143151, inspection: 7001617, salvage: 15288623,
  specialist: 15610937, fleet: 34358847, rov: 28959127, agency: 36176845,
};

async function get(id, file, w, h, q) {
  const dest = path.join(out, file);
  if (fs.existsSync(dest)) return;
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w * 2}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await sharp(buf).resize(w, h, { fit: "cover", position: "attention" }).webp({ quality: q }).toFile(dest);
  console.log(file, fs.statSync(dest).size);
}

(async () => {
  fs.mkdirSync(path.join(out, "ports"), { recursive: true });
  fs.mkdirSync(path.join(out, "services"), { recursive: true });
  const jobs = [
    ...Object.entries(ports).map(([k, id]) => () => get(id, `ports/${k}.webp`, 640, 440, 62)),
    ...Object.entries(services).map(([k, id]) => () => get(id, `services/${k}.webp`, 900, 1100, 66)),
  ];
  for (let i = 0; i < jobs.length; i += 6) await Promise.all(jobs.slice(i, i + 6).map((j) => j()));
})();
