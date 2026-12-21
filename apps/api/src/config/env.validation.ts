/**
 * Validação mínima das variáveis de ambiente (#22).
 * Falha na inicialização, com mensagem clara, em vez de quebrar depois
 * numa query ou numa porta inválida.
 */
export function validateEnv(
  config: Record<string, unknown>,
): Record<string, unknown> {
  const databaseUrl = config.DATABASE_URL;
  if (
    typeof databaseUrl !== 'string' ||
    !databaseUrl.startsWith('postgresql://')
  ) {
    throw new Error(
      'DATABASE_URL ausente ou inválida: esperada uma URL postgresql:// ' +
        '(copie .env.example para .env na raiz do monorepo).',
    );
  }

  if (config.PORT !== undefined) {
    const port = Number(config.PORT);
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error(`PORT inválida: ${String(config.PORT)}`);
    }
  }

  return config;
}
