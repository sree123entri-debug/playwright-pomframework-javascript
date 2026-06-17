import { test, expect } from '@playwright/test';
import { login } from '../pages/login.js';

test('testlogin' ,async({page})=>{

const l=new login(page);
await l.gotopage();
await l.verifylogin('sree123entri@gmail.com','dewr@@#123');

await page.waitForTimeout(3000);


})