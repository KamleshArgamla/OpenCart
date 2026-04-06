import {test} from '@playwright/test';
import * as Sections from '../../pages/PageIndex'
import user from '../../data/userdata.json'
import { time } from 'node:console';
// require('dotenv').config()

test('Sanity: TC_RF_101_Validate that user can register a new account', async({page})=>{
    const home = new Sections.HomePage(page)
    const registration = new Sections.RegistrationPage(page)
    await home.NAVIGATE_TO_HOME_PAGE()
    await home.CLICK_MY_ACCOUNT()
    await home.CLICK_REGISTER()
    await registration.FILL_REGISTRATION_FORM(
        user.USER_DETAILS_1.FIRST_NAME!,
        user.USER_DETAILS_1.LAST_NAME!,
        process.env.USERNAME1!,
        user.USER_DETAILS_1.TELEPHONE!,
        process.env.PASSWORD1!,
        process.env.CONFIRM_PASSWORD1!
    )
    // await setTimeout(() => {}, 5000);
});