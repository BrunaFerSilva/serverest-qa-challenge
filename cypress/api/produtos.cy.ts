import { ServerestApi, LoginResponse } from '../support/api/ServerestApi';
import { buildAdminUser, buildProduct } from '../support/helpers/dataFactory';

describe('API · Produtos', () => {
  const api = new ServerestApi();

  it('deve listar produtos cadastrados', () => {
    api.listProducts().then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('produtos');
      expect(response.body.produtos).to.be.an('array');
      expect(response.body.quantidade).to.be.at.least(0);
    });
  });

  it('administrador deve cadastrar produto com token válido', () => {
    const admin = buildAdminUser();
    const product = buildProduct();

    api.registerUser(admin).then((registerResponse) => {
      expect(registerResponse.status).to.eq(201);

      api.login(admin.email, admin.password).then((loginResponse) => {
        const { authorization } = loginResponse.body as LoginResponse;

        api.createProduct(product, authorization).then((createResponse) => {
          expect(createResponse.status).to.eq(201);
          expect(createResponse.body.message).to.eq('Cadastro realizado com sucesso');
          expect(createResponse.body._id).to.be.a('string').and.not.be.empty;
        });
      });
    });
  });

  it('deve negar cadastro de produto sem autenticação', () => {
    const product = buildProduct();

    api.createProductWithoutAuth(product).then((response) => {
      expect(response.status).to.eq(401);
      expect(response.body.message).to.match(/token/i);
    });
  });
});
