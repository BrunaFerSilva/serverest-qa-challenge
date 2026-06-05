import { ServerestApi, RegisterResponse } from '../support/api/ServerestApi';
import { buildUser } from '../support/helpers/dataFactory';

describe('API · Usuários', () => {
  const api = new ServerestApi();

  it('deve cadastrar um novo usuário com sucesso', () => {
    const user = buildUser();

    api.registerUser(user).then((response) => {
      expect(response.status).to.eq(201);
      const body = response.body as RegisterResponse;
      expect(body.message).to.eq('Cadastro realizado com sucesso');
      expect(body._id).to.be.a('string').and.not.be.empty;

      api.getUserById(body._id).then((getResponse) => {
        expect(getResponse.status).to.eq(200);
        expect(getResponse.body.email).to.eq(user.email);
        expect(getResponse.body.nome).to.eq(user.nome);
        expect(getResponse.body.administrador).to.eq('false');
      });
    });
  });

  it('deve rejeitar cadastro com e-mail já utilizado', () => {
    const user = buildUser();

    api.registerUser(user).then((first) => {
      expect(first.status).to.eq(201);

      api.registerUser(user).then((duplicate) => {
        expect(duplicate.status).to.eq(400);
        expect(duplicate.body.message).to.eq('Este email já está sendo usado');
      });
    });
  });
});
