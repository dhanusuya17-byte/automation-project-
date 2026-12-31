@Login
Feature: Customer login
  As a registered customer
  I want to log in to Demo Web Shop
  So that I can access my account

  Scenario Outline: Log in with registered Excel credentials
    Given I have a registered customer from Excel data set "<dataSet>"
    When I log in with the Excel credentials for "<dataSet>"
    Then I should be logged in as that customer

    Examples:
      | dataSet |
      | user1   |
      | user2   |
