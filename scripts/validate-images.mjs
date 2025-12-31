import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, '..');

const companiesPath = path.join(rootDir, 'src', 'data', 'companies.json');
const publicDir = path.join(rootDir, 'public');

function validateImages() {
  console.log(JSON.stringify({ type: 'validation_start', file: companiesPath }));

  if (!fs.existsSync(companiesPath)) {
    console.error(
      JSON.stringify({
        type: 'validation_error',
        file: companiesPath,
        details: ['companies.json file not found'],
      })
    );
    process.exit(1);
  }

  const companies = JSON.parse(fs.readFileSync(companiesPath, 'utf-8'));
  const missingImages = [];

  for (const company of companies) {
    if (company.galleryImages && Array.isArray(company.galleryImages)) {
      for (const image of company.galleryImages) {
        const imagePath = path.join(publicDir, image.src);
        if (!fs.existsSync(imagePath)) {
          missingImages.push({
            company: company.slug,
            src: image.src,
            expectedPath: imagePath,
          });
        }
      }
    }
  }

  if (missingImages.length > 0) {
    console.error(
      JSON.stringify({
        type: 'validation_error',
        file: companiesPath,
        details: missingImages.map(
          (img) => `Missing image for ${img.company}: ${img.src}`
        ),
      })
    );
    process.exit(1);
  }

  console.log(
    JSON.stringify({
      type: 'validation_success',
      file: companiesPath,
      imagesValidated: companies.reduce(
        (acc, c) => acc + (c.galleryImages?.length || 0),
        0
      ),
    })
  );
  process.exit(0);
}

validateImages();
