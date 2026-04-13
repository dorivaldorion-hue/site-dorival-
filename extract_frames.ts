import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const videoUrl = 'https://res.cloudinary.com/dezwlu6p2/video/upload/v1776084036/Laptop_opening_on_202604130940_jnjg3w.mp4';
const videoPath = path.join(process.cwd(), 'video.mp4');
const framesDir = path.join(process.cwd(), 'public', 'frames');

console.log('Downloading video...');
execSync(`curl -s -o ${videoPath} ${videoUrl}`);

if (!fs.existsSync(framesDir)) {
  fs.mkdirSync(framesDir, { recursive: true });
}

console.log('Extracting frames...');
// Extract at 15 fps, scale to 1280px width to save space and memory
execSync(`ffmpeg -y -i ${videoPath} -vf "fps=15,scale=1280:-1" -c:v libwebp -quality 80 ${framesDir}/frame_%04d.webp`);

console.log('Counting frames...');
const frames = fs.readdirSync(framesDir).filter(f => f.endsWith('.webp'));
console.log(`Extracted ${frames.length} frames.`);
