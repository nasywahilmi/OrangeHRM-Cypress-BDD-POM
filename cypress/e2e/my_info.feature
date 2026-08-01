Feature: My Info profile management
  As a logged-in employee
  I want to update my profile information
  So that my personal data stays current

  Background:
    Given I am logged in to OrangeHRM
    And I open the My Info menu

  Scenario: Update contact details with valid data
    When I open the Contact Details section
    And I update the mobile number with a valid value
    And I click Save
    Then the contact details should be saved successfully
    And I should see a success message

  Scenario: Reject invalid mobile number format
    When I open the Contact Details section
    And I enter an invalid mobile number
    And I click Save
    Then the contact details page should remain open