@Wishlist
Feature: Product wishlist
  As a registered customer
  I want to save a book to my wishlist
  So that I can find it later

  Scenario: Add a book to the wishlist
    Given I am logged in with Excel credentials for "user1"
    When I add "Computing and Internet" from Books to my wishlist
    Then the wishlist should contain "Computing and Internet"
