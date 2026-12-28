import { asset } from './assets';

// Every image in src/assets/images is picked up by Vite at build time. A glob
// (instead of static imports) keeps the build working even if a downloaded
// copy of the project is missing some binary files: the missing ones are
// simply skipped and the next available format is used.
const bundled = import.meta.glob('../assets/images/*.{jpg,jpeg,png,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

// The images attached by the user are also kept in uploads/ inside the
// project. If a copy ships that folder but not the bundled .jpg files, the
// original attachments are bundled and used directly — still local files,
// no external links.
const uploads = import.meta.glob('../../uploads/*.{jpg,jpeg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const UPLOAD_ALIASES: Record<string, string> = {
  '1798133432191_sy4jbpdua': 'p-cards',
  '1798133432233_nu9fa6vcl': 'p-mood',
  '1798133432192_404dh9z20': 'portrait',
};

const uploadsByName: Record<string, string[]> = {};
for (const [path, url] of Object.entries(uploads)) {
  const file = path.split('/').pop() ?? '';
  const base = file.replace(/\.[a-z0-9]+$/i, '');
  const name = UPLOAD_ALIASES[base];
  if (!name) continue;
  (uploadsByName[name] ??= []).push(url);
}

const hasBundledRaster = Object.keys(bundled).some((key) => /\.(jpe?g|png)$/i.test(key));

/**
 * Ordered list of URLs for a logical image (e.g. "/images/portrait.jpg" or
 * "portrait"): bundled .jpg → original attachment from uploads/ → .png →
 * vector .svg twin. The vector twin is plain text, so it is present in every
 * copy of the project.
 */
export function imageSources(nameOrPath: string): string[] {
  const name = nameOrPath.replace(/^.*\//, '').replace(/\.[a-z0-9]+$/i, '');
  const out: string[] = [];

  const jpg = bundled[`../assets/images/${name}.jpg`];
  const png = bundled[`../assets/images/${name}.png`];
  const svg = bundled[`../assets/images/${name}.svg`];

  if (jpg) out.push(jpg);
  for (const url of uploadsByName[name] ?? []) out.push(url);
  if (png) out.push(png);

  // A project copy may keep raster originals in its public folder instead.
  if (hasBundledRaster) {
    out.push(asset(`/images/${name}.png`), asset(`/images/${name}.jpg`));
  }

  if (svg) out.push(svg);
  out.push(asset(`/images/${name}.svg`));

  return out;
}
