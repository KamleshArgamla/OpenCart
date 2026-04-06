import { test,Page } from "@playwright/test";
import * as Sections from '../../pages/PageIndex'
test ('Sanity: TC_LF_001_Validate login into the Application using valid credentials', async ({page}) => {
    const home = new Sections.HomePage(page)
    const login = new Sections.LoginPage(page)
    await login.NAVIGATE_TO_LOGIN_PAGE()
    await login.VALIDATE_LOGIN_PAGE()
    await login.FILL_LOGIN_FORM(process.env.USERNAME1!, process.env.PASSWORD1!)
    await login.VALIDATE_SUCCESSFUL_LOGIN()
    await setTimeout(() => {}, 5000);
}
)