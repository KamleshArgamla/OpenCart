import {test,Page} from '@playwright/test'
import * as Sections from '../../pages/PageIndex'
test('Regression: TC_LF_002_Validate logging into the Application using invalid credentials (i.e. Invalid email address and Invalid Password)', async ({page}) => {
    const login = new Sections.LoginPage(page)
    await login.NAVIGATE_TO_LOGIN_PAGE()
    await login.VALIDATE_LOGIN_PAGE()
    await login.FILL_LOGIN_FORM(process.env.USERNAME1!, process.env.PASSWORD1!)
    await login.VALIDATE_SUCCESSFUL_LOGIN()
});