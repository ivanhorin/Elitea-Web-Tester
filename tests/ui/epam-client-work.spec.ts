import { test, expect } from '@playwright/test';

// EPAM Client Work navigation test
// Steps:
// 1. Navigate to https://www.epam.com/
// 2. Select "Services" from the header menu
// 3. Click the "Explore Our Client Work" link
// 4. Verify that the "Client Work" text is visible on the page

test('EPAM - Client Work navigation', async ({ page }) => {
  // Navigate to EPAM homepage and wait for network to be idle
  await page.goto('https://www.epam.com/', { waitUntil: 'networkidle' });

  // Click the "Services" link in the header
  const servicesLink = page.getByRole('link', { name: /Services/i });
  await expect(servicesLink).toBeVisible({ timeout: 5000 });
  await servicesLink.click();

  // Click the "Explore Our Client Work" link
  const exploreLink = page.getByRole('link', { name: /Explore Our Client Work/i });
  // Sometimes the link may appear after interacting with the header; wait for it
  await expect(exploreLink).toBeVisible({ timeout: 7000 });
  await Promise.all([
    page.waitForLoadState('networkidle'),
    exploreLink.click(),
  ]);

  // Verify the "Client Work" text is visible on the page
  const clientWorkText = page.getByText(/Client Work/i);
  await expect(clientWorkText).toBeVisible({ timeout: 10000 });
});
