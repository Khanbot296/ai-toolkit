const fs = require('fs');

function fix(file, from, to) {
  let c = fs.readFileSync(file, 'utf8');
  c = c.split(from).join(to);
  fs.writeFileSync(file, c);
}

// ConfigurableAiTool
fix('src/components/tools/ConfigurableAiTool.tsx', "/* Initialize */default options from tool config ", "/* Initialize default options from tool config */\n");
fix('src/components/tools/ConfigurableAiTool.tsx', "/* Build prompt using custom config logic or fallback */let ", "/* Build prompt using custom config logic or fallback */\nlet ");

// ImageCropper
fix('src/components/tools/ImageCropper.tsx', "/* We'll just return the original image since this is a */mock implementation. }", "/* We'll just return the original image since this is a mock implementation. */\n}");
fix('src/components/tools/ImageCropper.tsx', "/* 1.5 seconds */}}", "/* 1.5 seconds */\n}\n}");

// TimestampConverter
fix('src/components/tools/TimestampConverter.tsx', "/* ms */)", "/* ms */\n)");

// AdminDashboardPage
fix('src/pages/AdminDashboardPage.tsx', "/* Sidebar */<aside", "/* Sidebar */\n<aside");
fix('src/pages/AdminDashboardPage.tsx', "/* Main Content */<main", "/* Main Content */\n<main");

// specializedMedia.ts
fix('src/registry/categories/specializedMedia.ts', "/* Requires external Whisper API or similar */]", "/* Requires external Whisper API or similar */\n]");
fix('src/registry/categories/specializedMedia.ts', "/* Requires ElevenLabs or similar */]", "/* Requires ElevenLabs or similar */\n]");

// storageService.ts
let c = fs.readFileSync('src/services/storageService.ts', 'utf8');
c = c.replace(/\/\* We do not store sensitive prompt data or full generated output by \*\/default for privacy, \/\/ unless strictly required\. We'll store basic metadata\. \}/, "/* We do not store sensitive prompt data or full generated output by default for privacy, unless strictly required. We'll store basic metadata. */\n}");
c = c.replace(/\/\* Keep last 100 entries \*\/const/g, "/* Keep last 100 entries */\nconst");
fs.writeFileSync('src/services/storageService.ts', c);

console.log("Fixed all!");
