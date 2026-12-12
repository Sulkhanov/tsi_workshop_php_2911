import puppeteer from 'puppeteer';
import { mkdirSync } from 'fs';

const BASE = 'http://localhost:5173';
const DIR  = './screenshots';
mkdirSync(DIR, { recursive: true });

const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
const page    = await browser.newPage();
await page.setViewport({ width: 1280, height: 800 });

async function shot(name) {
  await page.screenshot({ path: `${DIR}/${name}`, fullPage: false });
  console.log('captured', name);
}

// --- Screenshot 1: empty state ---
await page.goto(BASE, { waitUntil: 'networkidle0' });
await shot('01-homepage.png');

// --- Screenshot 2: several tasks added ---
async function addTask(text) {
  await page.click('.task-input');
  await page.type('.task-input', text);
  await page.click('.btn-add');
  await page.waitForFunction(
    (t) => [...document.querySelectorAll('.task-text')].some(el => el.textContent === t),
    {}, text
  );
}

await addTask('Complete Lab N2 report');
await addTask('Review React components');
await addTask('Push project to GitHub');
await addTask('Prepare project passport');
await shot('02-added-tasks.png');

// --- Screenshot 3: completed and pending ---
await page.click('.task-item:nth-child(1) .toggle-btn');
await page.click('.task-item:nth-child(3) .toggle-btn');
await new Promise(r => setTimeout(r, 300));
await shot('03-completed-tasks.png');

// --- Screenshot 4: filtered (completed only) ---
const filters = await page.$$('.filter-btn');
await filters[2].click(); // "Completed"
await new Promise(r => setTimeout(r, 200));
await shot('04-filtered-tasks.png');

// --- Screenshot 5: after deleting a task ---
await filters[0].click(); // "All"
await new Promise(r => setTimeout(r, 200));
// hover to reveal delete button
await page.hover('.task-item:nth-child(2)');
await page.waitForFunction(() => {
  const btn = document.querySelector('.task-item:nth-child(2) .btn-delete');
  return btn && window.getComputedStyle(btn).opacity !== '0';
});
await page.click('.task-item:nth-child(2) .btn-delete');
await new Promise(r => setTimeout(r, 300));
await shot('05-deleted-task.png');

// --- Screenshot 6: mobile layout ---
await page.setViewport({ width: 375, height: 812 });
await filters[0].click();
await new Promise(r => setTimeout(r, 200));
await shot('06-mobile-layout.png');

await browser.close();
console.log('All screenshots saved to', DIR);
