class DashboardPage {
  assertVisible() {
    cy.url().should('include', '/dashboard');
    cy.contains('Dashboard').should('be.visible');
  }

  openUserMenu() {
    cy.get('.oxd-userdropdown-name').click();
  }

  clickLogout() {
    cy.contains('a', 'Logout').click();
  }
}

module.exports = new DashboardPage();