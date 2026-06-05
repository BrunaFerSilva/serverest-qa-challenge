import { UserPayload, ProductPayload } from '../helpers/dataFactory';

export interface LoginResponse {
  message: string;
  authorization: string;
}

export interface RegisterResponse {
  message: string;
  _id: string;
}

export class ServerestApi {
  private readonly baseUrl = Cypress.env('apiUrl') as string;

  private request(
    method: Cypress.HttpMethod,
    path: string,
    options: Partial<Cypress.RequestOptions> = {},
  ) {
    return cy.request({
      method,
      url: `${this.baseUrl}${path}`,
      failOnStatusCode: false,
      ...options,
    });
  }

  registerUser(user: UserPayload) {
    return this.request('POST', '/usuarios', { body: user });
  }

  login(email: string, password: string) {
    return this.request('POST', '/login', { body: { email, password } });
  }

  listProducts() {
    return this.request('GET', '/produtos');
  }

  createProduct(product: ProductPayload, token: string) {
    return this.request('POST', '/produtos', {
      body: product,
      headers: { Authorization: token },
    });
  }

  createProductWithoutAuth(product: ProductPayload) {
    return this.request('POST', '/produtos', { body: product });
  }

  getUserById(id: string) {
    return this.request('GET', `/usuarios/${id}`);
  }
}
