// Part B - Task 1: Form test
// Site under test: https://www.saucedemo.com
// The checkout flow has a real form (first name, last name, zip code).
// Author: Eman Fatima Nisar | SP23-BSE-053

describe("SauceDemo - Checkout form", () => {

  it("fills the checkout form and submits to reach the order confirmation", () => {
    // Arrange: log in and add an item to the cart
    cy.login("standard_user", "secret_sauce");
    cy.get("#add-to-cart-sauce-labs-backpack").click();
    cy.get(".shopping_cart_badge").should("have.text", "1");

    // Go to cart and start checkout
    cy.get(".shopping_cart_link").click();
    cy.get("#checkout").click();
    cy.url().should("include", "/checkout-step-one.html");

    // Fill out the form
    cy.get("#first-name").type("Eman");
    cy.get("#last-name").type("Fatima");
    cy.get("#postal-code").type("54000");
    cy.get("#continue").click();

    // Overview page, then finish
    cy.url().should("include", "/checkout-step-two.html");
    cy.get("#finish").click();

    // Assert the confirmation / success message
    cy.url().should("include", "/checkout-complete.html");
    cy.get(".complete-header")
      .should("be.visible")
      .and("have.text", "Thank you for your order!");
  });
});
