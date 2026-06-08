import { test, expect } from '@playwright/test';
import { AlertsPage } from '../pages/theInternetHerokuApp/AlertsPage';
import { ModalsPage } from '../pages/theInternetHerokuApp/ModalsPage';
import { WindowsPage } from '../pages/theInternetHerokuApp/WindowsPage';
import { UploadPage } from '../pages/theInternetHerokuApp/UploadPage';
import { DownloadPage } from '../pages/theInternetHerokuApp/DownloadPage';
import { NestedFrames } from '../pages/theInternetHerokuApp/NestedFrames';
import { IFramePage } from '../pages/theInternetHerokuApp/IFramePage';

test.describe('JS Dialogs', () => {

    test('waitForEvent dialog - inspect type and message before handling', async ({ page }) => {
        const alertsPage = new AlertsPage(page);

        await alertsPage.goto();

        const dialogPromise = page.waitForEvent('dialog');

        alertsPage.clickAlertButton();

        const dialog = await dialogPromise;

        await alertsPage.assertDialogType(dialog, 'alert');
        await alertsPage.assertDialogMessage(dialog, 'I am a JS Alert');

        await dialog.accept();

        await alertsPage.assertResult('You successfully clicked an alert');
    });

    test('JS Confirm Dialog - Accepting the dialog', async ({ page }) => {
        const alertsPage = new AlertsPage(page);

        await alertsPage.goto();

        const dialogPromise = page.waitForEvent('dialog');

        alertsPage.clickConfirmButton();

        const dialog = await dialogPromise;

        await alertsPage.assertDialogType(dialog, 'confirm');
        await alertsPage.assertDialogMessage(dialog, 'I am a JS Confirm');

        await dialog.accept();

        await alertsPage.assertResult('You clicked: Ok');
    });

    test('JS Confirm Dialog - Dismissing the dialog', async ({ page }) => {
        const alertsPage = new AlertsPage(page);

        await alertsPage.goto();

        const dialogPromise = page.waitForEvent('dialog');

        alertsPage.clickConfirmButton();

        const dialog = await dialogPromise;

        await alertsPage.assertDialogType(dialog, 'confirm');
        await alertsPage.assertDialogMessage(dialog, 'I am a JS Confirm');

        await dialog.dismiss();

        await alertsPage.assertResult('You clicked: Cancel');
    });

    test('JS Prompt Dialog - Insert a value and validate it', async ({ page }) => {
        const alertsPage = new AlertsPage(page);

        await alertsPage.goto();

        const dialogPromise = page.waitForEvent('dialog');
        alertsPage.clickPromptButton();
        const dialog = await dialogPromise;

        await alertsPage.assertDialogType(dialog, 'prompt');
        await alertsPage.assertDialogMessage(dialog, 'I am a JS prompt');

        const inputValue = 'Niks';
        await dialog.accept(inputValue);
        await alertsPage.assertResult(`You entered: ${inputValue}`);
    });

});

test.describe('DOM Modals', () => {
    test('cliking the Close button hides the DOM Modal', async ({ page }) => {
        const modalsPage = new ModalsPage(page);

        await modalsPage.goto();
        await modalsPage.assertModalVisible();
        await modalsPage.clickCloseModalButton();
        await modalsPage.assertModalHidden();
    });
});

test.describe('File upload and file download', () => {
    test('File upload', async ({ page }) => {
        const uploadPage = new UploadPage(page);
        await uploadPage.goto();

        await uploadPage.uploadFile('utils/uploadExample.txt');
        await uploadPage.clickUploadButton();

        await uploadPage.assertUploadSuccess();
        await uploadPage.assertUploadedFileName('uploadExample.txt');
    });

    test('File download', async ({ page }) => {
        const downloadPage = new DownloadPage(page);
        await downloadPage.goto();

        const [download] = await Promise.all([
            page.waitForEvent('download'),
            downloadPage.clickFirstFileLink()
        ]);

        console.log(download)

        await downloadPage.asertFileSaved(download);
        
    });
});

test.describe('New Windows / Popups', () => {
    test('Capture the new window / popup before it opens', async ({ page }) => {
        const windowsPage = new WindowsPage(page);

        await windowsPage.goto();

        const [popup] = await Promise.all([
            page.waitForEvent('popup'),
            windowsPage.clickNewWindowLink()
        ]);

        await popup.waitForLoadState();
        
        const newWindowPage = new WindowsPage(popup);
        await newWindowPage.assertPageHeading('New Window');
    });
});

test.describe('Nested frames and iFrames', () => {

    test('Nested frames', async ({ page }) => {
        const nestedFrames = new NestedFrames(page);

        await nestedFrames.goto();

        await nestedFrames.assertFrameContains('frame-left', 'LEFT');
        await nestedFrames.assertFrameContains('frame-middle', 'MIDDLE');
        await nestedFrames.assertFrameContains('frame-right', 'RIGHT');
    });

    test.only('iFrames - Insert a value and validate it', async ({ page }) => {
        const iFramePage = new IFramePage(page);

        await iFramePage.goto();

        const text = 'Niks Playwright 2026';
        await iFramePage.insertValueIntoIFrame(text);
        await iFramePage.assertEditorContains(text);
    });

});
