import {Page, expect, Locator} from '@playwright/test'
import * as Sections from '../pages/PageIndex'
import assertMSG from '../data/validation.json'


export default class HomePage {
    readonly page: Page;
    readonly logo: Locator;
    readonly MyAccount: Locator;
    readonly Register: Locator;
    readonly Login: Locator;
    readonly assertions: InstanceType<typeof Sections.Assertions>;
    readonly actions: InstanceType<typeof Sections.Actions>

    
    constructor(page: Page) {
        this.page = page;
        this.assertions = new Sections.Assertions();
        this.actions = new Sections.Actions(page)  // ← PASS 'page' HERE
        this.logo = page.getByAltText('Your Store');    
        this.MyAccount = page.locator("//span[text()='My Account']");
        this.Register = page.getByRole('link', {name: 'Register'}); 
        this.Login = page.getByRole('link', {name: 'Login'});
    }
    
    async NAVIGATE_TO_HOME_PAGE() {
        const appUrl = process.env.APP_URL!;
        await this.actions.navigateTo(appUrl, assertMSG.STATE_MESAGE.NAVIGATED_TO_HOME_PAGE)  // ← PASS URL & MESSAGE
    }
    
    async VALIDATING_LOGO() {
        await this.assertions.assertElementVisible(this.logo, assertMSG.VISIBILITY_CHECKS.LOGO_VISIBLE)  // ← PASS ELEMENT & MESSAGE
    }
    
    async CLICK_MY_ACCOUNT() {
        await this.actions.clickElement(this.MyAccount, assertMSG.CLICK_ACTIONS.MY_ACCOUNT_CLICK)  // ← PASS ELEMENT & MESSAGE
    }
    
    async CLICK_REGISTER() {
        await this.actions.clickElement(this.Register, assertMSG.CLICK_ACTIONS.REGISTER_CLICK)
    }
    async CLICK_LOGIN_BUTTON() {
        await this.actions.clickElement(this.Login, assertMSG.CLICK_ACTIONS.LOGIN_OPTION_CLICK)
    }
    async CLICK_LOGO() {
        await this.actions.clickElement(this.logo, assertMSG.CLICK_ACTIONS.LOGO_CLICK)
    }
    
}