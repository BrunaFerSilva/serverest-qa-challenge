import { LoginPage } from '../support/pages/LoginPage';
import { ClientHomePage } from '../support/pages/HomePage';
import { ServerestApi } from '../support/api/ServerestApi';
import { buildUser } from '../support/helpers/dataFactory';

describe('E2E · Login', () => {
  const loginPage = new LoginPage();
  const homePage = new ClientHomePage();
  const api = new ServerestApi();

  it('deve autenticar usuário existente e acessar a home', () => {
    const user = buildUser({ password: 'senha123' });

    api.registerUser(user).then((response) => {
      expect(response.status).to.eq(201);

      loginPage.visit();
      loginPage.login(user.email, user.password);

      homePage.assertLoaded();
      cy.contains('Serverest Store', { timeout: 15_000 }).should('be.visible');
    });
  });

  it('deve exibir mensagem de erro com credenciais inválidas', () => {
    loginPage.visit();
    loginPage.login('naoexiste@mailinator.com', 'senhaerrada');

    cy.contains('Email e/ou senha inválidos', { timeout: 10_000 }).should('be.visible');
    cy.url().should('include', 'login');
  });

  it('deve navegar para cadastro a partir da tela de login', () => {
    loginPage.visit();
    loginPage.goToRegister();

    cy.url().should('include', 'cadastrarusuarios');
    cy.contains('h2', 'Cadastro').should('be.visible');
  });
});
