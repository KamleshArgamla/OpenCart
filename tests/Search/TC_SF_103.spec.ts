import { test } from '@playwright/test'
import * as Sections from '../../pages/PageIndex'

test ('Regression: TC_SF_103_Validate that user can search for the pduct with search criteria', async({page}) => {
    const search = new Sections.SearchPage(page)
    const login = new Sections.LoginPage(page)
    const productName = 'iMac'
    const seacrhLocator = search.searchCriteriainput
    const search_criteria_Button = search.search_criteria_button
    const search_bar_Button = search.search_Bar_Button
    await login.LOGIN_WITH_VALID_CREDENTIALS()
    await search.CLICK_SEARCH_BUTTON(search_bar_Button)
    await search.SEARCH_FOR_PRODUCT(productName,seacrhLocator,search_criteria_Button)
    await search.VALIDATE_SUCCESSFUL_PRODUCT_SEARCH(productName)
})