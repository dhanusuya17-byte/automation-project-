@Registration
Feature: Customer registration
  As a new Demo Web Shop customer
  I want to register with my details
  So that I can use the shopping features

  Scenario Outline: Register a customer from Excel data
    Given I am on the Demo Web Shop registration page
    When I submit the registration form for Excel data set "<dataSet>"
    Then I should see the registration confirmation

    Examples:
      | dataSet |
      | user1   |
      | user2   |
