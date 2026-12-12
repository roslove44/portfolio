// Measures every image in public/ and writes the sizes to src/data/image-sizes.json.
// BlogImage uses them to keep the right space for an image before it loads, so the text below does not jump.
// Runs before each build. After adding an image, run `npm run images:sizes` to see it in dev too.
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const PUBLIC_DIR = path.resolve("public");
const OUTPUT = path.resolve("src/data/image-sizes.json");
const IMAGE_EXTENSIONS = new Set([".avif", ".gif", ".jpeg", ".jpg", ".png", ".svg", ".webp"]);

let sharp;
try {
	sharp = (await import("sharp")).default;
} catch {
	// Never block a build: without sharp, the committed file stays as it is
	console.warn("image-sizes: sharp is not available, keeping the current file");
	process.exit(0);
}

const entries = await readdir(PUBLIC_DIR, { recursive: true, withFileTypes: true });
const images = entries
	.filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
	.map((entry) => {
		const file = path.join(entry.parentPath ?? entry.path, entry.name);
		return { file, src: `/${path.relative(PUBLIC_DIR, file).split(path.sep).join("/")}` };
	})
	.sort((a, b) => (a.src < b.src ? -1 : 1));

const lines = [];
for (const { file, src } of images) {
	try {
		const { width, height } = await sharp(file).metadata();
		if (width && height) lines.push(`\t${JSON.stringify(src)}: [${width}, ${height}]`);
	} catch (error) {
		console.warn(`image-sizes: cannot read ${src}: ${error.message}`);
	}
}

await writeFile(OUTPUT, `{\n${lines.join(",\n")}\n}\n`);
console.log(`image-sizes: ${lines.length} images measured`);
