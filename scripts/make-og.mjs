// Renders public/og.png (1200x630) from an inline HTML card with Playwright's chromium.
import { chromium } from '@playwright/test';
import { fileURLToPath } from 'node:url';

const html = `<!doctype html><html><body style="margin:0;width:1200px;height:630px;background:#fbfaf7;color:#1c1b19;
font-family:Georgia,'Times New Roman',serif;display:flex;flex-direction:column;justify-content:center;padding:0 96px;box-sizing:border-box">
<div style="font-size:96px;font-weight:600;letter-spacing:-1px;line-height:1.05">Rupali Bhatnagar</div>
<div style="font:400 36px system-ui,sans-serif;margin-top:28px;color:#5f5b54">Senior Software Engineer · AI-assisted engineering</div>
<div style="height:3px;width:120px;background:#9a3b1e;margin-top:40px"></div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.screenshot({ path: fileURLToPath(new URL('../public/og.png', import.meta.url)) });
await browser.close();
console.log('wrote public/og.png');
