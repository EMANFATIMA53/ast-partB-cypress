// Part B - Task 2: Assertions, Aliases & Custom Commands
// Site under test: https://www.saucedemo.com
// Author: Eman Fatima Nisar | SP23-BSE-053

describe("SauceDemo - Assertions, Aliases & Custom Commands", () => {

  // beforeEach Hook: log in before every test so we don't repeat it (uses the
  // custom cy.login command, which itself calls cy.visit).
  beforeEach(() => {
    cy.login("standard_user", "secret_sauce");
    cy.url().should("include", "/inventory.html");
  });

  // --- Assertion Practice: three different assertion types, three elements ---

  it("Assertion 1 - be.visible on the page title", () => {
    cy.get(".title").should("be.visible");
  });

  it("Assertion 2 - have.text on the first product name", () => {
    cy.get(".inventory_item_name").first().should("have.text", "Sauce Labs Backpack");
  });

  it("Assertion 3 - have.attr: a product image has a src", () => {
    cy.get(".inventory_list img").first().should("have.attr", "src");
  });

  // --- Negative Assertion: something does NOT exist / is NOT visible ---

  it("Negative - the cart badge does not exist before adding anything", () => {
    cy.get(".shopping_cart_badge").should("not.exist");
  });

  // --- Alias Practice: save an element with .as(), reuse it with @alias ---

  it("Alias - stores the cart link and reuses it", () => {
    cy.get(".shopping_cart_link").as("cartLink");

    // First use the alias to assert, then use it again to click.
    cy.get("@cartLink").should("be.visible");
    cy.get("#add-to-cart-sauce-labs-backpack").click();
    cy.get("@cartLink").click();

    cy.url().should("include", "/cart.html");
  });

  // --- Custom Command: the whole beforeEach already proves cy.login works, ---
  //     but here is an explicit test using it inside the body too.

  it("Custom command - cy.login lands on the inventory page", () => {
    cy.login("standard_user", "secret_sauce");
    cy.get(".title").should("have.text", "Products");
  });
});
