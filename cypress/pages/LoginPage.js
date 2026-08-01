class LoginPage {
  visit() {
    cy.visit('/auth/login');
  }

  enterUsername(username) {
    cy.get('input[name="username"]').clear().type(username);
  }

  enterPassword(password) {
    cy.get('input[name="password"]').clear().type(password, { log: false });
  }

  submit() {
    cy.get('button[type="submit"]').click();
  }

  assertOnLoginPage() {
    cy.url().should('include', '/auth/login');
    cy.get('input[name="username"]').should('be.visible');
  }

  assertInvalidCredentialsMessage() {
    cy.contains('Invalid credentials').should('be.visible');
  }
}

module.exports = new LoginPage();