import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const profile = JSON.parse(await readFile(path.join(root, 'content/data/profile.json'), 'utf8'));
const avatar = profile.avatar;
if (typeof avatar !== 'string' || !avatar.startsWith('/') || avatar.startsWith('//')) {
  console.log('No local portrait configured; using the original image.');
} else {
  const publicDir = path.join(root, 'public');
  const source = path.resolve(publicDir, '.' + avatar);
  if (!source.startsWith(publicDir + path.sep)) throw new Error('Invalid portrait path');
  const original = await sharp(source).metadata();
  console.log('Portrait source:', original.width + ' x ' + original.height);
  const target = path.join(publicDir, 'media');
  await mkdir(target, { recursive: true });
  for (const size of [192, 384, 576]) {
    await sharp(source)
      .autoOrient()
      .resize(size, size, { fit: 'cover', position: 'centre', kernel: 'lanczos3' })
      .sharpen({ sigma: 0.6, m1: 0.5, m2: 1.5 })
      .jpeg({ quality: 95, chromaSubsampling: '4:4:4' })
      .toFile(path.join(target, 'generated-portrait-' + size + '.jpg'));
    console.log('Prepared portrait:', size + ' x ' + size);
  }
}
