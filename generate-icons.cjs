const sharp = require('sharp');
const fs = require('fs');

async function generate() {
  const input = 'public/ai-hub-logo.png';
  
  // Create different sizes
  await sharp(input).resize(180, 180).toFile('public/apple-touch-icon.png');
  await sharp(input).resize(32, 32).toFile('public/favicon-32x32.png');
  await sharp(input).resize(16, 16).toFile('public/favicon-16x16.png');
  
  // Favicon.ico typically contains multiple sizes, but 32x32 is often fine as a simple replacement
  await sharp(input).resize(32, 32).toFormat('png').toFile('public/favicon.ico');
  
  // Clean up
  fs.copyFileSync(input, 'public/logo.png');
}

generate().catch(console.error);
