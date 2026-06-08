import { expect, FrameLocator, Locator, Page } from "@playwright/test";
import { BasePage } from "../BasePage";

export class IFramePage extends BasePage{

    // Locators
    readonly editorFrame: FrameLocator;
    readonly editorBody: Locator;

    constructor(page: Page) {
        super(page);
        this.editorFrame = page.frameLocator('#mce_0_ifr');
        this.editorBody = this.editorFrame.locator('#tinymce');
    }

    // Methods

    async goto() {
        await this.page.goto('/iframe');
    }

    async insertValueIntoIFrame(text: string) {
        // set the iFrame body contentEditable DOM attribute to true to enable editing
        await this.editorBody.evaluate((el: HTMLElement) => { el.contentEditable = 'true'; });
        await this.editorBody.fill(text);
    }

    async assertEditorContains(expectedText: string) {
        await expect(this.editorBody).toContainText(expectedText);
    }

}
