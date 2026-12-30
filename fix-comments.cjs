const fs = require('fs');

const filesToFix = [
  "src/components/ToolCard.tsx",
  "src/components/ToolExecutor.tsx",
  "src/components/admin/AdminToolsManagement.tsx",
  "src/components/layout/AnimatedBackground.tsx",
  "src/components/tools/Base64Tool.tsx",
  "src/components/tools/ConfigurableAiTool.tsx",
  "src/components/tools/HashGenerator.tsx",
  "src/components/tools/ImageCompressor.tsx",
  "src/components/tools/ImageCropper.tsx",
  "src/components/tools/ProjectLogoGenerator.tsx",
  "src/components/tools/TimestampConverter.tsx",
  "src/components/tools/UuidGenerator.tsx",
  "src/pages/AdminDashboardPage.tsx",
  "src/pages/CategoryPage.tsx",
  "src/pages/ToolDetailsPage.tsx",
  "src/registry/categories/specializedMedia.ts",
  "src/services/apiClient.ts",
  "src/services/storageService.ts"
];

for (const file of filesToFix) {
  let content = fs.readFileSync(file, 'utf8');
  let newContent = content.replace(/\/\/\s+([a-zA-Z0-9 _,:.\-\/\(\)\&]*?)\s+(?=(const|let|var|if|return|setTimeout|try|catch|function|class|export|import|console|case|default|switch|break|\}|<))/g, "/* $1 */\n");
  fs.writeFileSync(file, newContent);
}

console.log("Fixed comments using regex");
