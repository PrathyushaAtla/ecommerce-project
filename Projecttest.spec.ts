import { test, expect } from "@playwright/test";
import { Loginpage } from './Projectlogin.spec';
import data from "./Inputdate.json";

test('execution file',async({page}) =>{

     const loginpage = new Loginpage(page);
     await loginpage.openapplication();
     await loginpage.login(
        data.username,
        data.password
    );
    await page.waitForTimeout(5000);

});