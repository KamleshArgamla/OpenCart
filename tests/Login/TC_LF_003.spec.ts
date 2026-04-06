import {test,Page} from '@playwright/test'
import * as Sections from '../../pages/PageIndex'
test('Regression: TC_LF_003_Validate logging into the Application using invalid email address and valid Password)', async ({page}) => {
    const login = new Sections.LoginPage(page);
    await login.NAVIGATE_TO_LOGIN_PAGE()
    await login.VALIDATE_LOGIN_PAGE()
    await login.FILL_LOGIN_FORM(
        process.env.INVALID_USERNAME!,
        process.env.PASSWORD1!
        )
    await login.VALIDATE_INVALID_CREDENTIALS_WARNING()
});