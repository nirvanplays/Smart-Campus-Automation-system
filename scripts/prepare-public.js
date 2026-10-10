const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

function copyDirSync(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === '.cache') continue;
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Ensure public dir exists and clean previous contents
if (fs.existsSync(publicDir)) {
  fs.rmSync(publicDir, { recursive: true, force: true });
}
fs.mkdirSync(publicDir, { recursive: true });

// 1. Copy root index.html
fs.copyFileSync(path.join(rootDir, 'index.html'), path.join(publicDir, 'index.html'));

// 2. Copy frontend assets (html, css, js, angular, bootstrap, jquery)
const frontendSubdirs = ['html', 'css', 'js', 'angular', 'bootstrap', 'jquery'];
for (const sub of frontendSubdirs) {
  const src = path.join(rootDir, 'frontend', sub);
  const dest = path.join(publicDir, 'frontend', sub);
  copyDirSync(src, dest);
  // Also copy directly to top-level for direct path access (e.g. /css/styles.css)
  copyDirSync(src, path.join(publicDir, sub));
}

// 3. Copy compiled React builds
const votingBuild = path.join(rootDir, 'frontend', 'react', 'voting-app', 'build');
if (fs.existsSync(votingBuild)) {
  copyDirSync(votingBuild, path.join(publicDir, 'voting'));
  copyDirSync(votingBuild, path.join(publicDir, 'frontend', 'react', 'voting-app', 'build'));
}

const leaveBuild = path.join(rootDir, 'frontend', 'react', 'leave-app', 'build');
if (fs.existsSync(leaveBuild)) {
  copyDirSync(leaveBuild, path.join(publicDir, 'leave'));
  copyDirSync(leaveBuild, path.join(publicDir, 'frontend', 'react', 'leave-app', 'build'));
}

console.log('✅ Public directory prepared successfully for production deployment.');
