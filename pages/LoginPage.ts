import { Page,test,Locator } from "@playwright/test";
import * as Sections from '../pages/PageIndex'
import assertMSG from '../data/validation.json'
import user from '../data/userdata.json'

export default class LoginPage {
    readonly page:Page;
    readonly home:Sections.HomePage;
    readonly Desktops:Locator;
    readonly LaptopsNotebooks:Locator;
    readonly Components:Locator;
    readonly Tablets:Locator;
    readonly Software:Locator;
    readonly PhonesPDAs:Locator;
    readonly Cameras:Locator;
    readonly MP3Players:Locator;
    readonly LoginEmail:Locator;
    readonly LoginPassword:Locator;
    readonly LoginButton:Locator;
    readonly assertions:InstanceType<typeof Sections.Assertions>
    readonly actions:InstanceType<typeof Sections.Actions>
    readonly ReturningCustomerText:Locator;
    readonly MyOders:Locator;
    readonly InvalidLoginWarning:Locator;
    constructor(page:Page){
        this.page = page
        this.home = new Sections.HomePage(page)
        this.Desktops = page.getByRole('link', { name: 'Desktops' });
        this.LaptopsNotebooks = page.getByRole('link', { name: 'Laptops & Notebooks' });
        this.Components = page.getByRole('link', { name: 'Components' });
        this.Tablets = page.getByRole('link', { name: 'Tablets' });
        this.Software = page.getByRole('link', { name: 'Software' });
        this.PhonesPDAs = page.getByRole('link', { name: 'Phones & PDAs' });
        this.Cameras = page.getByRole('link', { name: 'Cameras' });
        this.MP3Players = page.getByRole('link', { name: 'MP3 Players' });
        this.LoginEmail = page.getByPlaceholder('E-Mail Address');
        this.LoginPassword = page.getByPlaceholder('Password');
        this.LoginButton = page.getByRole('button', { name: 'Login' });
        this.assertions = new Sections.Assertions();
        this.actions = new Sections.Actions(page)
        this.ReturningCustomerText = page.getByRole('heading', { name: 'Returning Customer' });
        this.MyOders = page.getByRole('heading', { name: 'My Orders' });
        this.InvalidLoginWarning = page.getByText(' Warning: No match for E-Mail Address and/or Password.');
    }

    async CLICK_LOGIN_BUTTON() {
        await this.actions.clickElement(this.LoginButton,
             assertMSG.CLICK_ACTIONS.LOGIN_BUTTON_CLICK)
    }
        async NAVIGATE_TO_LOGIN_PAGE() {
        await this.home.NAVIGATE_TO_HOME_PAGE()
        await this.home.CLICK_MY_ACCOUNT()
        await this.home.CLICK_LOGIN_BUTTON()
    }
    async VALIDATE_LOGIN_PAGE() {
        await this.assertions.assertElementVisible(
            this.ReturningCustomerText,
            assertMSG.VISIBILITY_CHECKS.RETURNING_CUSTOMER_TEXT_VISIBLE
        )
    }
    async FILL_LOGIN_FORM(email:string, password:string) {
        await this.actions.fillElement(this.LoginEmail,
            email,
            assertMSG.FILL_ACTIONS.LOGIN_EMAIL)
        await this.actions.fillElement(this.LoginPassword,
            password,
            assertMSG.FILL_ACTIONS.LOGIN_PASSWORD)
        await this.CLICK_LOGIN_BUTTON()
    }
    async LOGIN_WITH_VALID_CREDENTIALS() {
        await this.NAVIGATE_TO_LOGIN_PAGE()
        await this.FILL_LOGIN_FORM(process.env.USERNAME1!, process.env.PASSWORD1!)
        await this.home.CLICK_LOGO()
    }
    async VALIDATE_SUCCESSFUL_LOGIN() {
        await this.assertions.assertElementVisible(
            this.MyOders,
            assertMSG.VISIBILITY_CHECKS.MY_ORDERS_VISIBLE
        )
    }
    async VALIDATE_INVALID_CREDENTIALS_WARNING() {
        await this.assertions.assertElementVisible(
            this.InvalidLoginWarning,
            assertMSG.VISIBILITY_CHECKS.INVALID_LOGIN_WARNING_VISIBLE
        )
    }
}