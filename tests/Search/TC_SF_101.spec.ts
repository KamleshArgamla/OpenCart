import { test } from '@playwright/test'
import * as Sections from '../../pages/PageIndex'

test ('Sanity: TC_SF_101_Validate that user can search for a product', async({page})=>{
    const search = new Sections.SearchPage(page)
    const login = new Sections.LoginPage(page)
    const productName = 'iMac'
    await login.LOGIN_WITH_VALID_CREDENTIALS()
    await search.SEARCH_FOR_PRODUCT(productName,search.searchInput,search.search_Bar_Button)
});