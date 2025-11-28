// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Admin Features', () => {
    test.beforeEach(async ({ page }) => {
        // Login before each test
        await page.goto('/login');
        await page.fill('input[type="email"]', 'admin@test.com');
        await page.fill('input[type="password"]', 'password');
        await page.click('button[type="submit"]');
        await expect(page).toHaveURL('/dashboard');
    });

    test('should display dashboard stats and charts', async ({ page }) => {
        await expect(page.locator('text=Total Users')).toBeVisible();
        await expect(page.locator('text=Revenue')).toBeVisible();
        await expect(page.locator('text=Orders')).toBeVisible();

        // Verify New Features
        await expect(page.getByRole('heading', { name: 'Revenue Overview' })).toBeVisible({ timeout: 10000 }); // Chart Title
        await expect(page.getByRole('heading', { name: 'Recent Activity' })).toBeVisible({ timeout: 10000 }); // Feed Title
        await expect(page.getByRole('button', { name: 'Export' })).toBeVisible(); // Quick Action
    });

    test('should navigate to users page and add a new user', async ({ page }) => {
        await page.click('text=Users');
        await expect(page).toHaveURL('/users');

        // Verify list loads
        await expect(page.locator('text=User Management')).toBeVisible();

        // Add User
        await page.click('text=Add User');
        await expect(page.locator('text=Add New User')).toBeVisible(); // Modal title

        await page.fill('input[required]', 'Test User'); // Name
        // Need specific selectors if multiple inputs have same type
        // Using nth-match or specific hierarchy
        const inputs = page.locator('input[required]');
        await inputs.nth(0).fill('Test User');
        await inputs.nth(1).fill('test@user.com');

        await page.selectOption('select', 'Editor');

        // Click Add User in modal (last button with text Add User)
        await page.click('button:has-text("Add User") >> nth=1');

        // Verify user added to list
        await expect(page.locator('text=Test User')).toBeVisible();
        await expect(page.locator('text=test@user.com')).toBeVisible();
    });

    test('should navigate to settings and toggle dark mode', async ({ page }) => {
        await page.click('text=Settings');
        await expect(page).toHaveURL('/settings');

        // Toggle Dark Mode
        // Toggle Dark Mode
        // Find the row containing "Dark Mode" text
        const darkModeRow = page.locator('.flex.items-center.justify-between').filter({ hasText: 'Dark Mode' });

        // Click the button in that row
        await darkModeRow.locator('button').click();

        // Verify the toggle visual state change (translate-x-6)
        await expect(darkModeRow.locator('button span')).toHaveClass(/translate-x-6/);
    });
});
