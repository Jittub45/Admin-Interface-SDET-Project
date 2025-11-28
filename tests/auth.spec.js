// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
    test('should login with valid credentials', async ({ page }) => {
        await page.goto('/login');
        await page.fill('input[type="email"]', 'admin@test.com');
        await page.fill('input[type="password"]', 'password');
        await page.click('button[type="submit"]');

        await expect(page).toHaveURL('/dashboard');
        await expect(page.locator('text=Dashboard Overview')).toBeVisible();
    });

    test('should not login with empty credentials', async ({ page }) => {
        await page.goto('/login');
        await page.click('button[type="submit"]');

        // Should stay on login page
        await expect(page).toHaveURL('/login');
    });

    test('should redirect to login when accessing protected route', async ({ page }) => {
        await page.goto('/dashboard');
        await expect(page).toHaveURL('/login');
    });

    test('should logout successfully', async ({ page }) => {
        // Login first
        await page.goto('/login');
        await page.fill('input[type="email"]', 'admin@test.com');
        await page.fill('input[type="password"]', 'password');
        await page.click('button[type="submit"]');

        // Logout
        await page.click('text=Logout');
        await expect(page).toHaveURL('/login');
    });
});
