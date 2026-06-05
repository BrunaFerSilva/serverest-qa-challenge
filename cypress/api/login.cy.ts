import { ServerestApi, LoginResponse } from '../support/api/ServerestApi';
import { buildUser } from '../support/helpers/dataFactory';

describe('API · Login', () => {
  const api = new ServerestApi();

  it('deve autenticar usuário com credenciais válidas e retornar token', () => {
    const user = buildUser();

    api.registerUser(user).then((registerResponse) => {
      expect(registerResponse.status).to.eq(201);

      api.login(user.email, user.password).then((loginResponse) => {
        expect(loginResponse.status).to.eq(200);
        const body = loginResponse.body as LoginResponse;
        expect(body.message).to.eq('Login realizado com sucesso');
        expect(body.authorization).to.match(/^Bearer /);
      });
    });
  });

  it('deve retornar erro ao informar credenciais inválidas', () => {
    api.login('inexistente@mailinator.com', 'senhaerrada').then((response) => {
      expect(response.status).to.eq(401);
      expect(response.body.message).to.eq('Email e/ou senha inválidos');
    });
  });
});
