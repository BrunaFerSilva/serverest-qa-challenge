export class RegisterPage {
  visit() {
    cy.visit('/cadastrarusuarios');
    cy.contains('h2', 'Cadastro').should('be.visible');
  }

  register(name: string, email: string, password: string, asAdmin = false) {
    cy.get('[placeholder="Digite seu nome"]').clear().type(name);
    cy.get('[placeholder="Digite seu email"]').clear().type(email);
    cy.get('[placeholder="Digite sua senha"]').clear().type(password);

    if (asAdmin) {
      cy.contains('Cadastrar como administrador?').click();
    }

    cy.contains('button', 'Cadastrar').click();
  }
}
