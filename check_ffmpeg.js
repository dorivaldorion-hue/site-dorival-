const { execSync } = require('child_process');
try {
  const output = execSync('ffmpeg -version', { encoding: 'utf8' });
  console.log('FFmpeg is installed:', output.split('\n')[0]);
} catch (e) {
  console.error('FFmpeg not found:', e.message);
}
