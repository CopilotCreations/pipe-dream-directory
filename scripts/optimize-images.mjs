import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

const WIDTHS = [480, 960, 1440];
const SOURCE_DIR = path.join(rootDir, 'public', 'assets', 'companies');
const OUTPUT_DIR = path.join(rootDir, 'public', 'assets', 'optimized', 'companies');

async function optimizeImages() {
  const output = {
    type: 'optimization_start',
    sourceDir: SOURCE_DIR,
    outputDir: OUTPUT_DIR,
  };
  console.log(JSON.stringify(output));

  // Ensure output directory exists
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const companyDirs = fs.readdirSync(SOURCE_DIR).filter((dir) => {
    return fs.statSync(path.join(SOURCE_DIR, dir)).isDirectory();
  });

  let totalProcessed = 0;

  for (const companyDir of companyDirs) {
    const companySourcePath = path.join(SOURCE_DIR, companyDir);
    const companyOutputPath = path.join(OUTPUT_DIR, companyDir);

    // Create output directory for this company
    if (!fs.existsSync(companyOutputPath)) {
      fs.mkdirSync(companyOutputPath, { recursive: true });
    }

    const files = fs.readdirSync(companySourcePath).filter((file) => {
      return /\.(jpg|jpeg|png|webp)$/i.test(file);
    });

    for (const file of files) {
      const inputPath = path.join(companySourcePath, file);
      const ext = path.extname(file);
      const basename = path.basename(file, ext);

      for (const width of WIDTHS) {
        const outputFilename = `${basename}-${width}${ext}`;
        const outputPath = path.join(companyOutputPath, outputFilename);

        try {
          await sharp(inputPath)
            .resize(width, null, { withoutEnlargement: true })
            .jpeg({ quality: 80 })
            .toFile(outputPath);

          totalProcessed++;
        } catch (error) {
          console.error(
            JSON.stringify({
              type: 'optimization_error',
              file: inputPath,
              error: error.message,
            })
          );
        }
      }
    }
  }

  console.log(
    JSON.stringify({
      type: 'optimization_complete',
      totalProcessed,
    })
  );
}

optimizeImages().catch((error) => {
  console.error(
    JSON.stringify({
      type: 'optimization_error',
      error: error.message,
    })
  );
  process.exit(1);
});
