import { test } from '@playwright/test'
import * as Sections from '../../pages/PageIndex'
test ('Regression: TC_SF_102_Validate that user can search for a product with invalid name', async({page})=>{
    const search = new Sections.SearchPage(page)
    const login = new Sections.LoginPage(page)
    const searchInputLocator = search.searchInput;
    const searchButton = search.search_Bar_Button
    const invalidProductName = 'InvalidProduct123'
    await login.LOGIN_WITH_VALID_CREDENTIALS()
    await search.SEARCH_FOR_PRODUCT(invalidProductName,searchInputLocator,searchButton)
    await search.VALIDATE_NO_PRODUCTS_FOUND()
});