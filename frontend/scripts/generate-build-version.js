const fs = require('fs');
const path = require('path');

// Generate build version with timestamp
const buildVersion = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
const buildHash = require('crypto').randomBytes(8).toString('hex');

// Create comprehensive build info
const buildInfo = {
  version: buildVersion,
  hash: buildHash,
  timestamp: new Date().toISOString(),
  date: new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  }),
  env: process.env.NODE_ENV || 'production'
};

// Ensure public directory exists
const publicDir = path.join(__dirname, '..', 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

// Write build version to public folder
const publicPath = path.join(publicDir, 'build-version.json');
fs.writeFileSync(publicPath, JSON.stringify(buildInfo, null, 2));

// Also create a version file in src for import
const srcDir = path.join(__dirname, '..', 'src');
if (!fs.existsSync(srcDir)) {
  fs.mkdirSync(srcDir, { recursive: true });
}

const srcPath = path.join(srcDir, 'buildVersion.js');
const versionModule = `// Auto-generated build version file
export const BUILD_VERSION = ${JSON.stringify(buildInfo, null, 2)};
export default BUILD_VERSION;
`;

fs.writeFileSync(srcPath, versionModule);

console.log('🔧 Build Version Generated:');
console.log(`   Version: ${buildVersion}`);
console.log(`   Hash: ${buildHash}`);
console.log(`   Files created:`);
console.log(`   - ${publicPath}`);
console.log(`   - ${srcPath}`);