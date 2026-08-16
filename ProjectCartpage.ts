import {Page, Locator} from "@playwright/test";

export class CartPage{
   readonly checkout : Locator;

   constructor(private page: Page){
    this.checkout=page.locator('#checkout');
   }
   async clickoncheckout(){
    await this.checkout.click();
   }
}