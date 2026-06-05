import { LoginPage } from '../support/pages/LoginPage';
import { AdminHomePage } from '../support/pages/HomePage';
import { ServerestApi } from '../support/api/ServerestApi';
import { buildAdminUser } from '../support/helpers/dataFactory';

describe('E2E · Administrador', () => {
  const loginPage = new LoginPage();
  const adminHome = new AdminHomePage();
  const api = new ServerestApi();

  it('deve autenticar administrador e acessar painel admin', () => {
    const admin = buildAdminUser({ password: 'senha123' });

    api.registerUser(admin).then((response) => {
      expect(response.status).to.eq(201);

      loginPage.visit();
      loginPage.login(admin.email, admin.password);

      adminHome.assertLoaded();
      adminHome.assertWelcome(admin.nome);
    });
  });
});
