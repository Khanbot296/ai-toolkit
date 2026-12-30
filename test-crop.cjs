const sharp = require('sharp');
async function analyze() {
  const { data, info } = await sharp('public/ai-hub-logo-trimmed.png').raw().toBuffer({ resolveWithObject: true });
  
  const rowDensity = new Array(info.height).fill(0);
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const offset = (y * info.width + x) * 4;
      const alpha = data[offset + 3];
      if (alpha > 50) rowDensity[y]++;
    }
  }
  
  let currentStart = -1;
  for (let y = 0; y < info.height; y++) {
    if (rowDensity[y] > 10 && currentStart === -1) {
      currentStart = y;
    } else if (rowDensity[y] <= 10 && currentStart !== -1) {
      console.log(`Block from ${currentStart} to ${y}, height: ${y - currentStart}, max width: ${Math.max(...rowDensity.slice(currentStart, y))}`);
      currentStart = -1;
    }
  }
  if (currentStart !== -1) {
      console.log(`Block from ${currentStart} to ${info.height}, height: ${info.height - currentStart}, max width: ${Math.max(...rowDensity.slice(currentStart, info.height))}`);
  }
}
analyze();
