import type { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  const fortunes = [
    { label: '大吉', emoji: '🎉', color: '#10b981' },
    { label: '中吉', emoji: '😄', color: '#3b82f6' },
    { label: '小吉', emoji: '🙂', color: '#8b5cf6' },
    { label: '吉',   emoji: '😌', color: '#f59e0b' },
    { label: '末吉', emoji: '🤞', color: '#ec4899' },
    { label: '凶',   emoji: '💀', color: '#ef4444' },
  ];

  const pick = fortunes[Math.floor(Math.random() * fortunes.length)];

  // クエリパラメータでテーマを取得
  const theme = (req.query.theme as string) || 'default';

  // デフォルト設定
  let bgStart = '#111827';
  let bgEnd = pick.color;
  let textColor = '#fff';

  // テーマ切り替え
  if (theme === 'dark') {
    bgStart = '#000000';
    bgEnd = '#333333';
    textColor = '#00ffcc';
  } else if (theme === 'kawaii') {
    bgStart = '#ffe4f2';
    bgEnd = '#ffb6e6';
    textColor = '#ff4da6';
  } else if (theme === 'light') {
    bgStart = '#f3f4f6';
    bgEnd = '#e5e7eb';
    textColor = '#111827';
  }

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="420" height="80" role="img" aria-label="omikuji: ${pick.label}">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="${bgStart}"/>
      <stop offset="100%" stop-color="${bgEnd}"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" rx="12" fill="url(#g)"/>
  <text x="20"  y="48" font-family="system-ui,-apple-system,Segoe UI,Noto Sans JP,sans-serif" font-size="26" fill="${textColor}">今日の運勢：</text>
  <text x="200" y="50" font-family="system-ui,-apple-system,Segoe UI,Noto Sans JP,sans-serif" font-weight="700" font-size="30" fill="${textColor}">${pick.label}</text>
  <text x="360" y="50" font-size="26">${pick.emoji}</text>
</svg>`.trim();

  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('CDN-Cache-Control', 'no-store');
  res.setHeader('Vercel-CDN-Cache-Control', 'no-store');

  res.status(200).send(svg);
}
