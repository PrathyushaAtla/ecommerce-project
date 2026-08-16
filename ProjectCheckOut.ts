import {Page,Locator} from '@playwright/test';

export class CheckOut{

    readonly Firstname :Locator;
    readonly Lastname :Locator;
    readonly PostalCode : Locator;
    readonly continue :Locator;
    readonly Finish : Locator;

    constructor(private page:Page){
        this.Firstname=page.locator('#first-name');
        this.Lastname=page.locator("#last-name");
        this.PostalCode=page.locator("#postal-code");
        this.continue=page.locator("#continue");
        this.Finish=page.locator("#finish");
    }

    async checkout(fn:string ,ln:string ,pt:string){
        await this.Firstname.fill(fn);
        await this.Lastname.fill(ln);
        await this.PostalCode.fill(pt);
        await this.continue.click();
        await this.Finish.click();
    }
}