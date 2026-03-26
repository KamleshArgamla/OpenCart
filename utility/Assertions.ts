import { expect, Locator } from "@playwright/test";


export default class Assertions {
    async assertElementText(element:Locator,
         expectedText:string,
        message:string) {
    await expect(element, `${message}`).toHaveText(expectedText, {
      timeout:(5000),
    });
  }

async assertElementVisible(
    element:Locator,
    message:String,
    options = { continueOnFailure: false }
  ) {
    try {
      await expect(element, `${message}`).toBeVisible({
        timeout:(5000),
      });
    } catch (error) {
      if (options.continueOnFailure) {
        console.warn(
          `WARNING: ${message} — Element not visible, continuing test.`
        );
      } else {
        throw error;
      }
    }
  }
}

