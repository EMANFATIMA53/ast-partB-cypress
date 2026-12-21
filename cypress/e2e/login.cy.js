// Part B - Task 1: Login tests (3)
// Site under test: https://www.saucedemo.com
// Author: Eman Fatima Nisar | SP23-BSE-053
//
// Credentials for saucedemo:  standard_user / secret_sauce

describe("SauceDemo - Login", () => {

  // Login Test 1: valid credentials land on the inventory (home) page.
  it("logs in with valid username and password", () => {
    cy.visit("/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("secret_sauce");
    cy.get("#login-button").click();

    // Assert we reached the products/home page.
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("be.visible").and("have.text", "Products");
  });

  // Login Test 2: incorrect password shows an error message.
  it("shows an error for an incorrect password", () => {
    cy.visit("/");
    cy.get("#user-name").type("standard_user");
    cy.get("#password").type("wrong_password");
    cy.get("#login-button").click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Username and password do not match");
  });

  // Login Test 3: empty fields produce a validation message.
  it("shows a validation message when both fields are empty", () => {
    cy.visit("/");
    cy.get("#login-button").click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Username is required");
  });
});
