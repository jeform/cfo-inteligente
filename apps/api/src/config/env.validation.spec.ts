import { validateEnv } from './env.validation';

describe('validateEnv', () => {
  it('aceita DATABASE_URL postgresql válida', () => {
    const config = {
      DATABASE_URL: 'postgresql://cfo:senha@localhost:5432/db',
    };
    expect(validateEnv(config)).toBe(config);
  });

  it('rejeita DATABASE_URL ausente', () => {
    expect(() => validateEnv({})).toThrow('DATABASE_URL');
  });

  it('rejeita PORT fora do intervalo', () => {
    expect(() =>
      validateEnv({
        DATABASE_URL: 'postgresql://cfo:senha@localhost:5432/db',
        PORT: '99999',
      }),
    ).toThrow('PORT');
  });
});
