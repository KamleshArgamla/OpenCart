import {test,Page} from '@playwright/test'
import * as Sections from '../../pages/PageIndex'
test('TC_LF_003: Validate that user cannot login with invalid credentials', async ({page}) => {
    const login = new Sections.LoginPage(page);
    await login.NAVIGATE_TO_LOGIN_PAGE()
    await login.VALIDATE_LOGIN_PAGE()
    await login.FILL_LOGIN_FORM(
        process.env.INVALID_USERNAME!,
        process.env.INVALID_PASSWORD!
        )
    await login.VALIDATE_INVALID_CREDENTIALS_WARNING()
});