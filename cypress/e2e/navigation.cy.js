// Part B - Task 1: Navigation tests (2)
// Site under test: https://www.saucedemo.com
// Author: Eman Fatima Nisar | SP23-BSE-053

describe("SauceDemo - Navigation", () => {

  // Log in before each navigation test using the custom command.
  beforeEach(() => {
    cy.login("standard_user", "secret_sauce");
    cy.url().should("include", "/inventory.html");
  });

  // Navigation Test 1: open a menu link and assert the correct page opens.
  it("navigates to the cart via the cart link and the URL matches", () => {
    cy.get(".shopping_cart_link").click();

    cy.url().should("include", "/cart.html");
    cy.get(".title").should("have.text", "Your Cart");
  });

  // Navigation Test 2: visit 2 pages in sequence; each has the correct heading.
  it("visits a product detail page then the cart, checking each heading", () => {
    // Page 1: product detail
    cy.get(".inventory_item_name").first().click();
    cy.url().should("include", "/inventory-item.html");
    cy.get(".inventory_details_name").should("be.visible");

    // Page 2: back to products, then open the cart
    cy.get('[data-test="back-to-products"]').click();
    cy.get(".title").should("have.text", "Products");

    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "/cart.html");
    cy.get(".title").should("have.text", "Your Cart");
  });
});
