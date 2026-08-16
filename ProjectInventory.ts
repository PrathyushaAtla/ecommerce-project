import {Page,Locator} from "@playwright/test";

export class Inventory{

    readonly addBackpack: Locator;
    readonly cart: Locator;
    constructor(private page :Page){
        this.addBackpack =page.locator("#add-to-cart-sauce-labs-backpack");
        this.cart =page.locator("#shopping_cart_container");
    }

    async addproducttocart(){
      await  this.addBackpack.click();
    }

    async clickoncarticon(){
        await this.cart.click();
    }
}

