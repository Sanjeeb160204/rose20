import { test, expect, Page } from '@playwright/test';

async function enterPinDigits(page: Page, pin: string) {
  for (const ch of pin) {
    await page.getByRole('button', { name: `Digit ${ch}` }).click();
  }
}

test.describe('Where the Moon Keeps Her Roses', () => {
  test('unauthenticated media endpoint is blocked', async ({ request }) => {
    const res = await request.get('/api/media/signed-url?key=dance/test.mp4');
    expect(res.status()).toBe(401);
  });

  test('full journey: exterior, invalid & valid PIN, foyer, and all six rooms', async ({
    page,
  }, testInfo) => {
    const isMobile = testInfo.project.name === 'mobile';
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/');
    await expect(
      page.getByRole('heading', { name: 'Where the Moon Keeps Her Roses' })
    ).toBeVisible();

    // Wait for keypad to appear after Teddy greeting
    const keypad = page.getByRole('region', { name: 'Doorway Secret Keypad' });
    await expect(keypad).toBeVisible({ timeout: 10_000 });

    if (!isMobile) {
      await page.screenshot({ path: 'tests/screenshots/01-exterior-desktop.png' });
    } else {
      await page.screenshot({ path: 'tests/screenshots/01-exterior-mobile.png' });
    }

    // Wrong PIN test
    await enterPinDigits(page, '999999');
    await expect(page.getByText('not quite the secret')).toBeVisible();

    // Correct PIN: 171207
    await enterPinDigits(page, '171207');
    await expect(
      page.getByRole('heading', { name: 'The Royal Foyer' })
    ).toBeVisible({ timeout: 10_000 });

    if (!isMobile) {
      await page.screenshot({ path: 'tests/screenshots/02-foyer-desktop.png' });
    }

    // Verify all 6 doors exist
    for (const roomName of [
      'The Garden of Roses',
      'The Poetry Corner',
      'The Dance Room',
      'A Room of Her Own',
      'The Birthday Celebration Room',
      'A Message From Me',
    ]) {
      await expect(page.getByRole('button', { name: new RegExp(roomName) })).toBeVisible();
    }

    // Switch to Lite quality mode and verify attribute
    await page.getByRole('button', { name: 'Lite' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-quality', 'lite');

    // Room 01: Rose Garden
    await page.getByRole('button', { name: /The Garden of Roses/ }).click();
    await expect(
      page.getByRole('button', { name: 'Open Crimson Bloom I' })
    ).toBeVisible({ timeout: 8_000 });
    await page.waitForTimeout(550);
    if (!isMobile) {
      await page.screenshot({ path: 'tests/screenshots/04-rose-garden-desktop.png' });
    }
    await page.getByRole('button', { name: 'Open Crimson Bloom I' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: 'Return to Garden' }).click();
    await page.getByRole('button', { name: /Return to Foyer/ }).click();
    await expect(
      page.getByRole('heading', { name: 'The Royal Foyer' })
    ).toBeVisible({ timeout: 8_000 });

    // Room 02: Poetry Corner
    await page.getByRole('button', { name: /The Poetry Corner/ }).click();
    await expect(
      page.getByRole('heading', { name: 'The Poetry Corner' })
    ).toBeVisible({ timeout: 8_000 });
    await page.getByRole('button', { name: 'Open Frame I — English Verse' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('button', { name: 'Zoom in poem' }).click();
    await page.getByRole('button', { name: 'Close' }).click();
    await page.getByRole('button', { name: /Return to Foyer/ }).click();

    // Room 03: Dance Room
    await page.getByRole('button', { name: /The Dance Room/ }).click();
    await expect(
      page.getByRole('heading', { name: 'The Dance Room' })
    ).toBeVisible({ timeout: 8_000 });
    await page.getByRole('button', { name: /Return to Foyer/ }).click();

    // Room 04: Diary Room
    await page.getByRole('button', { name: /A Room of Her Own/ }).click();
    await expect(
      page.getByRole('heading', { name: 'A Room of Her Own' })
    ).toBeVisible({ timeout: 8_000 });
    await page.getByRole('button', { name: /Next Page/ }).click();
    await expect(page.getByText('Page 2 of 3')).toBeVisible();
    await page.getByRole('button', { name: /Return to Foyer/ }).click();

    // Room 05: Birthday Room
    await page.getByRole('button', { name: /The Birthday Celebration Room/ }).click();
    await expect(
      page.getByRole('heading', { name: 'The Birthday Celebration Room' })
    ).toBeVisible({ timeout: 8_000 });
    await page.getByRole('button', { name: 'Blow the Candles' }).click();
    await page.getByRole('button', { name: 'Cut the Cake' }).click();
    await expect(page.getByRole('button', { name: /Cake Cut/ })).toBeDisabled();
    if (!isMobile) {
      await page.screenshot({ path: 'tests/screenshots/03-birthday-desktop.png' });
    }
    await page.getByRole('button', { name: /Return to Foyer/ }).click();

    // Room 06: Private Theatre
    await page.getByRole('button', { name: /A Message From Me/ }).click();
    await expect(
      page.getByRole('heading', { name: 'A Message From Me' })
    ).toBeVisible({ timeout: 8_000 });
    await page.getByRole('button', { name: /Message I / }).first().click();
    await expect(page.getByText('Message I').first()).toBeVisible();
    await page.getByRole('button', { name: 'Skip' }).click();
    await page.getByRole('button', { name: /Return to Royal Foyer/ }).click();

    const unexpectedErrors = consoleErrors.filter(
      (msg) => !msg.includes('status of 401')
    );
    expect(unexpectedErrors).toEqual([]);
  });
});
