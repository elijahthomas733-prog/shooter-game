import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

test.beforeEach(async ({ page, baseURL, context }) => {
  const bundle = process.env.ASTRAL_STANDALONE;
  if (!bundle) return;
  const html = await readFile(bundle, 'utf8');
  const entry = new URL('/', baseURL).href;
  await context.setOffline(true);
  await page.route('**/*', route => route.request().url() === entry
    ? route.fulfill({ contentType: 'text/html', body: html })
    : route.abort());
});

async function nextResponse(page: Page, label: string) {
  const response = page.getByRole('button', { name: label, exact: true });
  // Reduced motion makes dialogue synchronous. Click successive line controls in
  // the browser to keep the full script test fast under software WebGL.
  const lines = await page.evaluate(() => {
    const visited: string[] = [];
    for (let i = 0; i < 120; i++) {
      const line = document.querySelector('[data-reveal]')?.textContent;
      if (line) visited.push(line);
      const next = document.querySelector<HTMLButtonElement>('button[data-action="line"]:not([hidden])');
      if (next?.textContent !== 'Continue') return visited;
      next.click();
    }
    throw new Error('Dialogue did not stop at a choice');
  });
  await expect(response).toBeVisible();
  await response.click();
  return lines;
}

test('Aeloria guides the player from the soul awakening through the final farewell', async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  await expect(page.getByText('Aeloria’s Celestial Sanctuary', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Begin Reincarnation' }).click();
  await expect(page.getByRole('heading', { name: 'You Died' })).toBeVisible();
  const awaken = page.getByRole('button', { name: 'Start Your New Life' });
  await expect(awaken).toBeHidden();
  await awaken.click();
  await expect(page.getByRole('heading', { name: 'Aeloria' })).toBeVisible();
  await expect(page.locator('[data-reveal]')).toHaveText('Oh! There you are!');
  await page.screenshot({ path: testInfo.outputPath('aeloria.png') });
  await page.mouse.move(760, 320);
  await page.mouse.down();
  await page.mouse.move(820, 336, { steps: 4 });
  await page.mouse.up();
  await page.mouse.wheel(0, -100);
  await page.screenshot({ path: testInfo.outputPath('orbit.png') });

  await nextResponse(page, 'Who are you?');
  expect(await nextResponse(page, 'Why are you helping me?')).toContain('My name is Aeloria, the Goddess of Love and Rebirth.');
  await nextResponse(page, 'I want to become the strongest.');
  expect(await nextResponse(page, 'Can you explain how these abilities work?')).toContain('Just remember that true strength is not measured by power alone.');
  expect(await nextResponse(page, 'Choose Your Skills')).toContain('Think of them as little seeds of possibility.');
  await page.getByRole('radio', { name: /New Soul/ }).check();
  const next = page.getByRole('button', { name: 'Continue', exact: true });
  await next.click();
  const stage = page.locator('.library-stage');
  await expect(page.getByRole('heading', {name:'The Library of Souls'})).toBeVisible();
  await expect(page.locator('[data-pages]')).toContainText('112 gifts');
  const box = (await stage.boundingBox())!;
  const firstX = box.x + box.width * .077;
  const firstY = box.y + box.height / 6 - 7;
  await page.mouse.click(firstX, firstY);
  await expect(page.getByRole('heading', {name:'Ember Lance'})).toBeVisible();
  await page.getByRole('button', {name:'Acquire Gift'}).click();
  const gifts = page.locator('[data-gifts]');
  await expect(gifts).toContainText('Ember Lance');
  await page.mouse.move(firstX + 120, firstY);
  await page.mouse.down();
  await page.mouse.move(firstX, firstY, {steps:5});
  await page.mouse.up();
  await expect(page.locator('[data-pages]')).toHaveText(/^2 \/ /);
  await expect(gifts).toContainText('Ember Lance');

  await page.getByRole('button', {name:'Divine', exact:true}).click();
  await expect(page.locator('[data-pages]')).toContainText('16 gifts');
  await stage.press('ArrowRight');
  await expect(page.getByRole('heading', {name:'Hero', exact:true})).toBeVisible();
  await page.getByRole('button', {name:'Acquire Gift'}).click();
  await expect(page.locator('[data-message]')).toContainText('Release your other gifts');
  await page.getByRole('button', {name:'Release Ember Lance'}).click();
  await page.getByRole('button', {name:'Acquire Gift'}).click();
  await expect(gifts).toContainText('Hero');
  await stage.press('ArrowRight');
  await expect(page.getByRole('heading', {name:'Sword Master', exact:true})).toBeVisible();
  await page.getByRole('button', {name:'Acquire Gift'}).click();
  await expect(page.locator('[data-message]')).toContainText('only one Divine');
  await page.screenshot({path:testInfo.outputPath('library-divine.png')});
  await page.getByRole('button', {name:'Release Hero'}).click();

  await page.getByRole('button', {name:'All Skills',exact:true}).click();
  const search = page.getByRole('searchbox', {name:'Search gifts by name'});
  await search.fill('Merciful Touch');
  await expect(page.locator('[data-pages]')).toContainText('1 gift');
  await page.locator('.library-access summary').click();
  await page.getByRole('button', {name:/Merciful Touch/}).click();
  await expect(page.locator('[data-inspection] canvas')).toBeVisible();
  await page.getByRole('button', {name:'Acquire Gift'}).click();
  await expect(gifts).toContainText('Merciful Touch');
  await search.fill('');
  await page.getByRole('button', {name:'Review Gifts'}).click();
  await expect(page.getByRole('dialog')).toContainText('Merciful Touch');
  await page.getByRole('button', {name:'Return to Library'}).click();
  await expect(gifts).toContainText('Merciful Touch');
  await page.screenshot({path:testInfo.outputPath('library-selected.png')});
  await page.getByRole('button', {name:'Review Gifts'}).click();
  await page.getByRole('button', {name:'Confirm Gifts'}).click();
  await expect(page.locator('[data-reveal]')).toHaveText('All finished, sweetheart?');
  await page.reload();
  await page.getByRole('button', {name:'Continue Character Creation'}).click();
  await expect(page.getByRole('textbox', { name: 'Character name' })).toHaveCount(0);
  expect(await nextResponse(page, 'Create Your Character')).toContain('Aww... you wish to protect others?');

  const name = page.getByRole('textbox', { name: 'Character name' });
  await name.fill('Lyra <&>');
  await page.screenshot({ path: testInfo.outputPath('manifested.png') });
  await page.getByRole('combobox', { name: 'Starting age' }).selectOption('17');
  await next.click();
  await page.getByRole('radio', { name: /Wisp/ }).check();
  await next.click();
  await page.getByRole('radio', { name: /Iron Soul/ }).check();
  await next.click();
  await expect(page.locator('.summary')).toContainText('Merciful Touch');
  await page.getByRole('button', { name: 'Confirm Appearance & Save' }).click();
  await expect(page.locator('[data-reveal]')).toHaveText('Oh, look at you!');
  await expect(page.getByRole('heading', { name: 'Reincarnation is ready.' })).toHaveCount(0);
  const farewell = await nextResponse(page, 'Will I ever see you again?');
  expect(farewell).toContain('Live freely. Laugh often. Love deeply.');
  await page.screenshot({ path: testInfo.outputPath('farewell.png') });
  expect(await nextResponse(page, 'Begin Your New Life')).toContain('Perhaps our paths will cross again someday.');
  await expect(page.getByRole('heading', { name: 'Reincarnation is ready.' })).toBeVisible();
  await page.reload();
  await next.click();
  for (const value of ['Lyra <&>', '17', 'New Soul', 'Wisp', 'Merciful Touch', 'Iron Soul']) {
    await expect(page.locator('.summary').getByText(value, { exact: true })).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('restores an existing Phase 1 save without replaying the opening', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('astral-vow.character', JSON.stringify({
    version: 1, savedAt: '2026-12-06T00:00:00Z',
    character: { name: 'Earlier Traveler', age: 16, mode: 'memory', race: 'human', skill: 'appraisal', difficulty: 'standard' },
  })));
  await page.goto('/');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Earlier Traveler')).toBeVisible();
});

test('reveals the current line without advancing it and ignores an invalid save', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('astral-vow.character', '{"version":1,"character":{"name":"Invalid"}}'));
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Continue' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Begin Reincarnation' }).click();
  await page.getByRole('button', { name: 'Start Your New Life' }).click();
  const nextLine = page.getByRole('button', { name: 'Continue', exact: true });
  const revealed = await nextLine.evaluate(button => {
    (button as HTMLButtonElement).click();
    const advance = document.querySelector<HTMLButtonElement>('button[data-action="line"]')!;
    if (advance.textContent !== 'Reveal line') throw new Error('Expected a line still revealing');
    advance.click();
    return document.querySelector('[data-reveal]')?.textContent;
  });
  expect(revealed).toBe("Goodness, aren't you a precious little thing?");
  await expect(nextLine).toBeVisible();
});

test('skips both opening conversations and preserves the required gift choice', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await page.getByRole('button', { name: 'Begin Reincarnation' }).click();
  await page.getByRole('button', { name: 'Start Your New Life' }).click();
  const skip = page.getByRole('button', { name: 'Skip Dialogue' });
  await skip.click();
  await expect(page.getByRole('heading', { name: 'Choose your reincarnation' })).toBeVisible();
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'The Library of Souls' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Review Gifts' })).toBeDisabled();
  await page.getByRole('searchbox', { name: 'Search gifts by name' }).fill('Water Drop');
  await page.locator('.library-stage').press('ArrowRight');
  await page.getByRole('button', { name: 'Acquire Gift' }).click();
  await page.getByRole('button', { name: 'Review Gifts' }).click();
  await expect(page.getByRole('dialog')).toContainText('Water Drop');
  await page.getByRole('button', { name: 'Confirm Gifts' }).click();
  await skip.click();
  await expect(page.getByRole('textbox', { name: 'Character name' })).toBeVisible();
  const draft = await page.evaluate(() => JSON.parse(localStorage.getItem('astral-vow.confirmed-gifts')!));
  expect(draft.skillIds).toEqual(['water-drop']);
  expect(errors).toEqual([]);
});
