export interface UserPayload {
  nome: string;
  email: string;
  password: string;
  administrador: 'true' | 'false';
}

export interface ProductPayload {
  nome: string;
  preco: number;
  descricao: string;
  quantidade: number;
}

export function uniqueEmail(prefix = 'qa'): string {
  const stamp = Date.now();
  const random = Math.floor(Math.random() * 10_000);
  return `${prefix}.${stamp}.${random}@mailinator.com`;
}

export function buildUser(overrides: Partial<UserPayload> = {}): UserPayload {
  return {
    nome: 'Usuario QA Challenge',
    email: uniqueEmail(),
    password: 'senha123',
    administrador: 'false',
    ...overrides,
  };
}

export function buildAdminUser(overrides: Partial<UserPayload> = {}): UserPayload {
  return buildUser({ administrador: 'true', nome: 'Admin QA Challenge', ...overrides });
}

export function buildProduct(overrides: Partial<ProductPayload> = {}): ProductPayload {
  const stamp = Date.now();
  return {
    nome: `Produto QA ${stamp}`,
    preco: 420,
    descricao: 'Produto criado pela suíte de testes automatizados',
    quantidade: 10,
    ...overrides,
  };
}
