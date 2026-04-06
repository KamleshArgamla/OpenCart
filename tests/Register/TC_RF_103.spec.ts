import {test} from '@playwright/test';
import * as Sections from '../../pages/PageIndex'
import user from '../../data/userdata.json'
import { time } from 'node:console';
// require('dotenv').config()

test('Regression: TC_RF_103_Validate Registering an Account by providing an invalid phone number', async({page})=>{
    const home = new Sections.HomePage(page)
    const registration = new Sections.RegistrationPage(page)
    await home.NAVIGATE_TO_HOME_PAGE()
    await home.CLICK_MY_ACCOUNT()
    await home.CLICK_REGISTER()
    await registration.FILL_REGISTRATION_FORM(
        user.USER_DETAILS_2.FIRST_NAME!,
        user.USER_DETAILS_2.LAST_NAME!,
        process.env.USERNAME2!,
        user.USER_DETAILS_2.TELEPHONE!,
        process.env.PASSWORD2!,
        process.env.CONFIRM_PASSWORD2!
    )
    // await setTimeout(() => {}, 5000);
});