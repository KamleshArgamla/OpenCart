import { test, Page, Locator } from '@playwright/test';
import * as Sections from '../pages/PageIndex'
import assertMSG from '../data/validation.json'

export default class SearchPage {
    readonly assertions: InstanceType<typeof Sections.Assertions>;
    readonly actions: InstanceType<typeof Sections.Actions>;
    readonly page: Page;
    readonly searchInput:Locator;
    readonly search_Bar_Button:Locator;
    readonly search_criteria_button:Locator;
    readonly noProductsFoundMessage:Locator;
    readonly searchCriteriainput:Locator;
    readonly categoryDropdown:Locator;
    constructor(page: Page) {
        this.page = page;
        this.assertions = new Sections.Assertions();
        this.actions = new Sections.Actions(page);
        this.searchInput = this.page.getByPlaceholder('Search');
        this.search_Bar_Button = this.page.locator('button[type="button"][class="btn btn-default btn-lg"]');
        this.search_criteria_button = this.page.getByRole('button', { name: 'Search' });
        this.noProductsFoundMessage = this.page.getByText('There is no product that matches the search criteria.');
        this.searchCriteriainput = this.page.getByPlaceholder('Keywords');
        this.categoryDropdown = this.page.getByRole('combobox');
    }

    // Dynamic locator for the prduct name
    getProductLink(productName: string) {
    return this.page.getByText('iMac', { exact: true });
    }

    async CLICK_SEARCH_BUTTON(searchButton:Locator) {
         await this.actions.clickElement(
                searchButton,
                assertMSG.CLICK_ACTIONS.SEARCH_BUTTON_CLICK);
         }
    async SEARCH_FOR_PRODUCT(product:string,searchInputlocator:Locator,searchButton:Locator) {
        await test.step('Searching for a product', async () => {
            await this.actions.fillElement(
                searchInputlocator,
                product, assertMSG.FILL_ACTIONS.SEARCH_INPUT);
            await this.CLICK_SEARCH_BUTTON(searchButton);
        });
    }
    async  SELECT_CATEGORY(categoryName:string) {
        await test.step(`Selecting category: ${categoryName}`, async () => {
            await this.actions.selectOption(
                this.categoryDropdown,
                categoryName,
                assertMSG.FILL_ACTIONS.CATEGORY_SELECTION);
        });
    }
    
    async VALIDATE_SUCCESSFUL_PRODUCT_SEARCH(productName:string) {
        await this.assertions.assertElementVisible(
                this.getProductLink(productName),
                assertMSG.VISIBILITY_CHECKS.SEARCH_PRODUCT_VISIBLE);
    }
    async VALIDATE_NO_PRODUCTS_FOUND() {
        await test.step('Validating that no products are found for the invalid product name', async () => {
            await this.assertions.assertElementVisible(
                this.noProductsFoundMessage,
                assertMSG.VISIBILITY_CHECKS.NO_PRODUCT_FOUND_VISIBLE,
                { continueOnFailure: true });
        });
    }

}