import {expect,Page,test,Locator} from '@playwright/test'
import * as dotenv from 'dotenv'
dotenv.config()
export default class Actions {
    readonly page:Page;
    constructor(page:Page){
        this.page = page
    }
async navigateTo(url:string, message:string) {
    await test.step(message, async () => {
      await this.page.goto(url);
    });
  }
async clickElement(element:Locator, message:string) {
    await test.step(message, async () => {
        await element.click({ trial: true });
        await element.click();
    });
}
async doubleClickElement(element:Locator, message:string) {
    await test.step(message, async() => {
        await element.dblclick({ trial: true });
        await element.dblclick();
    });
}
async fillElement(element:Locator, value:string, message:string) {
    await test.step(message, async() => {
        await element.waitFor({ state: 'visible' });
        await element.fill(value);
    });
}
async hoverElement(element:Locator, message:string) {
    await test.step(message, async() => {
        await element.hover({ trial: true });
        await element.hover();
    });
}
async selectOption(element:Locator, value:string, message:string) {
    await test.step(message, async() => {
        await element.selectOption(value);
    });
}

}
