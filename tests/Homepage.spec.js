import { test } from '@playwright/test';
import { Homepage } from '../pages/Homepage.js';

test('Home Page Test', async ({ page }) => {

    const home = new Homepage(page);

    await page.goto('https://www.mockbank.io/');
    await home.verifyhomepage();

});