Feature: Logout functionality
  As an authenticated user
  I want to log out from OrangeHRM
  So that my session ends securely

  Background:
    Given I am logged in to OrangeHRM

  Scenario: User can log out from the application
    When I open the user menu
    And I click the Logout option
    Then I should be redirected to the login page
    And I should no longer be authenticated