import { Page, Locator } from '@playwright/test';

export class MenuPage {
    readonly menu: Locator;
    readonly logout: Locator;

    constructor(private page: Page) {
        this.menu = page.locator("#react-burger-menu-btn");
        this.logout = page.locator("#logout_sidebar_link");
    }

    async logoutApplication() {
        await this.menu.click();
        await this.logout.click();
    }
}