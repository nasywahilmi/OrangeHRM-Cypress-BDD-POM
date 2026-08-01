class MyInfoPage {
  open() {
    cy.contains('span', 'My Info').click();
  }

  openContactDetails() {
    cy.contains('a', 'Contact Details').click();
  }

  updateMobileNumber(value) {
    cy.contains('.oxd-input-group', 'Mobile').find('input').first().clear().type(value);
  }

  clickSave() {
    cy.contains('button', 'Save').click();
  }

  assertSuccessMessage() {
    cy.contains('Successfully Updated').should('be.visible');
  }

  assertMobileValidationMessage() {
    cy.contains('.oxd-input-group', 'Mobile').find('input').should('not.have.value', 'invalid-number');
  }
}

module.exports = new MyInfoPage();