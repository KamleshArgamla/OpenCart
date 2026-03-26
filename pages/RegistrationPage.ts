import {Page,test,Locator} from '@playwright/test'
import * as Sections from './PageIndex'
import assertMSG from '../data/validation.json'
import user from '../data/userdata.json'
export default class RegistrationPage{
    readonly page:Page;
    readonly home:InstanceType<typeof Sections.HomePage>
    readonly actions:InstanceType<typeof Sections.Actions>
    readonly assertions:InstanceType<typeof Sections.Assertions>
    readonly FirstName: Locator;
    readonly LastName: Locator;
    readonly Email: Locator;
    readonly Telephone: Locator;
    readonly Password: Locator;
    readonly ConfirmPassword: Locator;  
    readonly PrivacyPolicy: Locator;
    readonly ContinueButton: Locator;
    readonly  AlreadyusedEmailWarning: Locator;
    constructor(page:Page){
        this.page = page
        this.home = new Sections.HomePage(page)
        this.actions = new Sections.Actions(page)
        this.assertions = new Sections.Assertions()
        this.FirstName = page.getByPlaceholder('First Name')
        this.LastName = page.getByPlaceholder('Last Name');
        this.Email = page.getByPlaceholder('E-Mail');
        this.Telephone = page.getByPlaceholder('Telephone');
        this.Password = page.locator("//input[@id='input-password']");
        this.ConfirmPassword = page.locator("//input[@id='input-confirm']");
        this.PrivacyPolicy = page.locator('input[name="agree"]');
        this.ContinueButton = page.getByRole('button', {name: 'Continue'});
        this.AlreadyusedEmailWarning = page.getByText(' Warning: E-Mail Address is already registered!');

    }
    async FILL_FIRSTNAME(firstname:string) {
        await this.actions.fillElement(this.FirstName,
            firstname,
            assertMSG.FILL_ACTIONS.FIRST_NAME)
    }
    async FILL_LASTNAME(lastname:string) {
        await this.actions.fillElement(this.LastName,
            user.USER_DETAILS_1.LAST_NAME,
            assertMSG.FILL_ACTIONS.LAST_NAME)
    }
    async FILL_EMAIL(email:string) {
        await this.actions.fillElement(this.Email,
            email,
            assertMSG.FILL_ACTIONS.EMAIL)
    }
    async FILL_TELEPHONE(telephone:string) {
        await this.actions.fillElement(this.Telephone,
            telephone,
            assertMSG.FILL_ACTIONS.TELEPHONE)
    }
    async FILL_PASSWORD(password:string) {
        await this.actions.fillElement(this.Password,
            password,
            assertMSG.FILL_ACTIONS.PASSWORD)
    }
    async FILL_CONFIRM_PASSWORD(confirmPassword:string) {
        await this.actions.fillElement(this.ConfirmPassword,
            confirmPassword,
            assertMSG.FILL_ACTIONS.CONFIRM_PASSWORD)
    }
    async CLICK_PRIVACY_POLICY() {
        await this.actions.clickElement(this.PrivacyPolicy, assertMSG.CLICK_ACTIONS.PRIVACY_POLICY_CLICK)
    }
    async CLICK_CONTINUE_BUTTON() {
        await this.actions.clickElement(
            this.ContinueButton,
            assertMSG.CLICK_ACTIONS.CONTINUE_BUTTON_CLICK
        );
    }   

    async FILL_REGISTRATION_FORM(firstName:string, lastName:string, email:string, telephone:string, password:string, confirmPassword:string) {
        await this.FILL_FIRSTNAME(firstName)
        await this.FILL_LASTNAME(lastName)
        await this.FILL_EMAIL(email)
        await this.FILL_TELEPHONE(telephone)
        await this.FILL_PASSWORD(password)
        await this.FILL_CONFIRM_PASSWORD(confirmPassword)
        await this.CLICK_PRIVACY_POLICY()
        await this.CLICK_CONTINUE_BUTTON()
    }
    async VALIDATE_ALREADY_REGISTERED_EMAIL_WARNING() {
        await this.assertions.assertElementVisible(
            this.AlreadyusedEmailWarning,
            assertMSG.VISIBILITY_CHECKS.ALREADY_REGISTERED_EMAIL_WARNING_VISIBLE
        )
    }
    
}