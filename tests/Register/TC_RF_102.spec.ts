import {test,Page } from "@playwright/test";
import * as Sections from '../../pages/PageIndex'
import user from '../../data/userdata.json'

test('Regression: TC_RF_102_Validate that user cannot register with an already registered email', async({page})=>{
    const home = new Sections.HomePage(page)
    const login = new Sections.LoginPage(page)
    const registration = new Sections.RegistrationPage(page)
    await home.NAVIGATE_TO_HOME_PAGE()
    await home.CLICK_MY_ACCOUNT()
    await home.CLICK_REGISTER()
    await registration.FILL_REGISTRATION_FORM(
        user.INVALID_USER_DETAILS.FIRST_NAME!,
        user.INVALID_USER_DETAILS.LAST_NAME!,
        process.env.INVALID_USERNAME!,
        user.INVALID_USER_DETAILS.TELEPHONE!,
        process.env.INVALID_PASSWORD1!,
        process.env.CONFIRM_PASSWORD1!
    )
    await registration.VALIDATE_ALREADY_REGISTERED_EMAIL_WARNING()
    // await setTimeout(() => {}, 5000);
});
