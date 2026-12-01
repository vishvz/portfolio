// Tells IndexNow engines (Bing, Yandex, Seznam, Naver) about every URL in the sitemap.
// Runs after `next build` on Vercel production builds only; never fails the build.
// The key is public by design: it is served at /<key>.txt so engines can verify ownership.
import { readFile } from 'node:fs/promises';

const KEY = 'a4d4c16f9c2c2674f94b4f5e03c54c91';

if (process.env.VERCEL_ENV !== 'production') {
  console.log('[indexnow] skipped: not a Vercel production build');
  process.exit(0);
}

try {
  const xml = await readFile('.next/server/app/sitemap.xml.body', 'utf8');
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const { host, origin } = new URL(urlList[0]);

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key: KEY, keyLocation: `${origin}/${KEY}.txt`, urlList }),
  });
  // 200/202 = accepted. 403 on the very first deploy can mean the key file wasn't live yet.
  console.log(`[indexnow] submitted ${urlList.length} URLs: HTTP ${res.status}`);
} catch (err) {
  console.warn('[indexnow] failed (build continues):', err.message);
}
