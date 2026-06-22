import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const codexRuntimeRequire = createRequire(
  '/Users/rishabh/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/',
);
const { chromium } = codexRuntimeRequire('playwright');
const situations = JSON.parse(await fs.readFile(path.join(root, 'data/situations.json'), 'utf8'));
const cards = JSON.parse(await fs.readFile(path.join(root, 'data/excuse_cards.json'), 'utf8'));
const npcs = JSON.parse(await fs.readFile(path.join(root, 'data/npcs.json'), 'utf8'));
const cardById = new Map(cards.map((card) => [card.id, card]));
const screenshotsDir = '/tmp/bach-gaya-60-scenarios';

await fs.mkdir(screenshotsDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
});

const results = [];

try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
  });
  page.setDefaultTimeout(12_000);

  for (let i = 0; i < situations.length; i += 1) {
    const situation = situations[i];
    const npc = npcs.find((item) => item.id === situation.npcId);
    const correctCard = cardById.get(situation.correctAnswerId);
    const expectedOptions = situation.optionIds.map((optionId) => cardById.get(optionId));
    const row = {
      index: i + 1,
      id: situation.id,
      npc: npc?.name ?? situation.npcId,
      correct: correctCard?.title ?? situation.correctAnswerId,
      promptVisible: false,
      optionsVisible: false,
      reachedResult: false,
      success: false,
      error: null,
    };

    try {
      await page.goto('http://localhost:8084', { waitUntil: 'networkidle', timeout: 60_000 });
      await page.waitForTimeout(1_150);
      await page.getByText('Play Endless').first().click();
      await page.waitForTimeout(250);

      const desired = (i + 0.001) / situations.length;
      await page.evaluate(({ forcedRandom }) => {
        let calls = 0;
        Math.random = () => {
          calls += 1;
          if (calls === 1) {
            return forcedRandom;
          }
          return 0.42;
        };
      }, { forcedRandom: desired });

      await page.mouse.click(210, 150);
      await page.waitForTimeout(650);

      const bodyBefore = await page.locator('body').innerText();
      row.promptVisible = bodyBefore.includes(situation.prompt);
      row.optionsVisible = expectedOptions.every((card) => card && bodyBefore.includes(card.title));

      if (!row.promptVisible || !row.optionsVisible || !correctCard) {
        throw new Error(`promptVisible=${row.promptVisible} optionsVisible=${row.optionsVisible}`);
      }

      await page.getByText(correctCard.title, { exact: true }).first().click();
      await page.waitForTimeout(850);

      const bodyAfter = await page.locator('body').innerText();
      row.reachedResult = bodyAfter.includes('YOUR ANSWER') && bodyAfter.includes('TOTAL SCORE');
      row.success = bodyAfter.includes('BACH GAYE');

      if (!row.reachedResult || !row.success) {
        throw new Error(`reachedResult=${row.reachedResult} success=${row.success}`);
      }

      if (i < 3) {
        await page.screenshot({
          path: path.join(screenshotsDir, `pass-${String(i + 1).padStart(2, '0')}-${situation.id}.png`),
          fullPage: true,
        });
      }
    } catch (error) {
      row.error = error?.message ?? String(error);
      await page.screenshot({
        path: path.join(screenshotsDir, `fail-${String(i + 1).padStart(2, '0')}-${situation.id}.png`),
        fullPage: true,
      });
    }

    results.push(row);
  }
} finally {
  await browser.close();
}

const counts = results.reduce(
  (acc, row) => {
    acc.total += 1;
    if (row.promptVisible) acc.promptVisible += 1;
    if (row.optionsVisible) acc.optionsVisible += 1;
    if (row.reachedResult) acc.reachedResult += 1;
    if (row.success) acc.success += 1;
    return acc;
  },
  { total: 0, promptVisible: 0, optionsVisible: 0, reachedResult: 0, success: 0 },
);

const correctFrequency = results.reduce((acc, row) => {
  acc[row.correct] = (acc[row.correct] ?? 0) + 1;
  return acc;
}, {});

const report = {
  counts,
  failures: results.filter((row) => row.error),
  topCorrectAnswers: Object.entries(correctFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8),
  screenshotsDir,
};

console.log(JSON.stringify(report, null, 2));

if (report.failures.length > 0) {
  process.exitCode = 1;
}
