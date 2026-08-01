Feature: Login functionality
  As a user of OrangeHRM
  I want to sign in securely
  So that I can access the application

  Background:
    Given the OrangeHRM login page is open

  Scenario: Successful login with valid credentials
    When I enter username "Admin"
    And I enter password "admin123"
    And I click the Login button
    Then I should be redirected to the dashboard
    And I should see the dashboard page

  Scenario: Failed login with invalid password
    When I enter username "Admin"
    And I enter password "wrongpassword"
    And I click the Login button
    Then I should remain on the login page
    And I should see a validation message indicating invalid credentials