export class LoginPage {
  visit() {
    cy.visit('/login');
    cy.contains('h1', 'Login').should('be.visible');
  }

  fillEmail(email: string) {
    cy.get('[placeholder="Digite seu email"]').clear().type(email);
  }

  fillPassword(password: string) {
    cy.get('[placeholder="Digite sua senha"]').clear().type(password);
  }

  submit() {
    cy.contains('button', 'Entrar').click();
  }

  login(email: string, password: string) {
    this.fillEmail(email);
    this.fillPassword(password);
    this.submit();
  }

  goToRegister() {
    cy.contains('Cadastre-se').click();
  }
}
