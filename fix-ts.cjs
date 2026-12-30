const fs = require('fs');
let c = fs.readFileSync('src/components/tools/TimestampConverter.tsx', 'utf8');
c = c.replace(/\/\/ If epoch is in seconds \(\< 100000000000\) or milliseconds /g, "");
fs.writeFileSync('src/components/tools/TimestampConverter.tsx', c);
