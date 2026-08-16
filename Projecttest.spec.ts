import { test, expect } from "@playwright/test";
import { Loginpage } from './Projectlogin';
import { Inventory } from './ProjectInventory';
import { CartPage } from './ProjectCartpage';
import { CheckOut } from './ProjectCheckOut';
import { MenuPage}from './ProjectMenu';
import data from "./Inputdate.json";

test('execution file',async({page}) =>{

     const loginpage = new Loginpage(page);
     const inventory =new Inventory(page);
     const cartpage =new CartPage(page);
     const checkout =new CheckOut(page);
     const menu = new MenuPage(page);
     await loginpage.openapplication();
     await loginpage.login(
        data.username,
        data.password
    );
    await inventory.addproducttocart();
    await inventory.clickoncarticon();
    await cartpage.clickoncheckout();
    await checkout.checkout(data.firstname,data.lastname,data.zipcode);
    await menu.logoutApplication();
    await page.waitForTimeout(7000);

});