// Is the built site ready to go live? Run `npm run build` first, with the download links set.
import { existsSync, readFileSync } from 'node:fs';

for (const file of ['.env', '.env.production']) if (existsSync(file)) process.loadEnvFile(file);
const problems = [];
if (!existsSync('dist/index.html')) problems.push('There is no built site. Run: npm run build');
for (const name of ['PUBLIC_DOWNLOAD_WINDOWS', 'PUBLIC_DOWNLOAD_MAC']) {
  const link = process.env[name];
  if (!link && name.endsWith('WINDOWS')) { console.log('Windows: the page says "coming soon".'); continue; }
  if (!link) { problems.push(`${name} is not set`); continue; }
  if (existsSync('dist/index.html') && !readFileSync('dist/index.html', 'utf8').includes(link)) problems.push(`The built page does not have the link in ${name}. Build it again.`);
  try {
    const answer = await fetch(link, { method: 'HEAD', signal: AbortSignal.timeout(15_000) });
    const size = Number(answer.headers.get('content-length')) / 1e6;
    if (!answer.ok) problems.push(`${link} answers ${answer.status}`);
    else if (size < 20) problems.push(`${link} is only ${size.toFixed(1)} MB, that is not the installer`);
  } catch (error) { problems.push(`${link} does not answer: ${error.message}`); }
}
if (problems.length) { console.error('Not ready:\n- ' + problems.join('\n- ')); process.exit(1); }
console.log('Ready.');
