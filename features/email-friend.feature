@EmailFriend
Feature: Email a friend
  As a registered customer
  I want to recommend a book to a friend
  So that they can view the product

  Scenario: Recommend a book to a friend
    Given I am logged in with Excel credentials for "user1"
    When I email "Computing and Internet" to a friend
    Then I should see the email-a-friend confirmation
