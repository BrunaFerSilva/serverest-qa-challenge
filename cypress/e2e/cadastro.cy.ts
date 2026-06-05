import { RegisterPage } from '../support/pages/RegisterPage';
import { ClientHomePage } from '../support/pages/HomePage';
import { ServerestApi } from '../support/api/ServerestApi';
import { buildUser, uniqueEmail } from '../support/helpers/dataFactory';

describe('E2E · Cadastro de usuário', () => {
  const registerPage = new RegisterPage();
  const homePage = new ClientHomePage();
  const api = new ServerestApi();

  it('deve cadastrar novo usuário e redirecionar para a home do cliente', () => {
    const email = uniqueEmail('e2e.cadastro');
    const password = 'senha123';
    const name = 'Usuario E2E Cadastro';

    registerPage.visit();
    registerPage.register(name, email, password);

    cy.contains('Cadastro realizado com sucesso', { timeout: 15_000 }).should('be.visible');
    homePage.assertLoaded();
  });

  it('deve exibir erro ao cadastrar e-mail já utilizado', () => {
    const user = buildUser({ password: 'senha123' });

    api.registerUser(user).then((response) => {
      expect(response.status).to.eq(201);

      registerPage.visit();
      registerPage.register(user.nome, user.email, user.password);

      cy.contains('Este email já está sendo usado', { timeout: 10_000 }).should('be.visible');
      cy.url().should('include', 'cadastrarusuarios');
    });
  });
});
