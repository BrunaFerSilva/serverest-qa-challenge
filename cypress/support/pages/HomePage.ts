export class ClientHomePage {
  assertLoaded() {
    cy.url().should('match', /\/home$/);
    cy.contains('button', 'Logout').should('be.visible');
  }
}

export class AdminHomePage {
  assertLoaded() {
    cy.url().should('include', '/admin/home');
    cy.contains('button', 'Logout').should('be.visible');
  }

  assertWelcome(adminName: string) {
    cy.contains('h1', `Bem Vindo ${adminName}`).should('be.visible');
  }
}
