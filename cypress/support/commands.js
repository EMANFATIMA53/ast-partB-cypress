// Custom Cypress commands (Task 2 - Custom Command)
// Author: Eman Fatima Nisar | SP23-BSE-053

// A reusable login command: fills username + password and clicks submit.
// Usage:  cy.login('standard_user', 'secret_sauce')
Cypress.Commands.add("login", (username, password) => {
  cy.visit("/");
  cy.get("#user-name").clear().type(username);
  cy.get("#password").clear().type(password);
  cy.get("#login-button").click();
});
