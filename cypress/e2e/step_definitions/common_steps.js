const {
  Given,
  When,
  Then,
} = require('@badeball/cypress-cucumber-preprocessor');
const loginPage = require('../../pages/LoginPage');
const dashboardPage = require('../../pages/DashboardPage');
const myInfoPage = require('../../pages/MyInfoPage');

Given('the OrangeHRM login page is open', () => {
  loginPage.visit();
  loginPage.assertOnLoginPage();
});

Given('I am logged in to OrangeHRM', () => {
  loginPage.visit();
  loginPage.enterUsername('Admin');
  loginPage.enterPassword('admin123');
  loginPage.submit();
  dashboardPage.assertVisible();
});

When('I enter username {string}', (username) => {
  loginPage.enterUsername(username);
});

When('I enter password {string}', (password) => {
  loginPage.enterPassword(password);
});

When('I click the Login button', () => {
  loginPage.submit();
});

Then('I should be redirected to the dashboard', () => {
  dashboardPage.assertVisible();
});

Then('I should see the dashboard page', () => {
  dashboardPage.assertVisible();
});

Then('I should remain on the login page', () => {
  loginPage.assertOnLoginPage();
});

Then('I should see a validation message indicating invalid credentials', () => {
  loginPage.assertInvalidCredentialsMessage();
});

When('I open the My Info menu', () => {
  myInfoPage.open();
});

When('I open the Contact Details section', () => {
  myInfoPage.openContactDetails();
});

When('I update the mobile number with a valid value', () => {
  myInfoPage.updateMobileNumber('081234567890');
});

When('I enter an invalid mobile number', () => {
  myInfoPage.updateMobileNumber('invalid-number');
});

When('I click Save', () => {
  myInfoPage.clickSave();
});

Then('the contact details should be saved successfully', () => {
  cy.contains('Successfully Updated').should('be.visible');
  cy.contains('.oxd-input-group', 'Mobile').find('input').should('have.value', '081234567890');
});

Then('I should see a success message', () => {
  cy.contains('Successfully Updated').should('be.visible');
});

Then('the invalid mobile number should not be saved', () => {
  cy.url().should('include', '/pim/contactDetails/empNumber/7');
  cy.contains('Contact Details').should('be.visible');
});

Then('the contact details page should remain open', () => {
  cy.url().should('include', '/pim/contactDetails/empNumber/7');
  cy.contains('Contact Details').should('be.visible');
});

When('I open the user menu', () => {
  dashboardPage.openUserMenu();
});

When('I click the Logout option', () => {
  dashboardPage.clickLogout();
});

Then('I should be redirected to the login page', () => {
  loginPage.assertOnLoginPage();
});

Then('I should no longer be authenticated', () => {
  loginPage.assertOnLoginPage();
});