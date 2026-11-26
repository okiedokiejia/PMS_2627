import type { AuthError } from "@supabase/supabase-js";

// Tradução dos erros de autenticação do Supabase para português

// Mensagem para cada código de erro
const MESSAGES: Record<string, string> = {
  // Login
  invalid_credentials: "O email ou a palavra-passe estão incorretos.",
  email_not_confirmed:
    "Ainda não confirmaste o teu email. Abre o email que te enviámos e carrega no link de confirmação.",
  user_banned: "Esta conta está bloqueada. Contacta o suporte.",

  // Registo
  user_already_exists: "Este email já está associado a uma conta.",
  email_exists: "Este email já está associado a uma conta.",
  weak_password:
    "A palavra-passe é demasiado fraca. Escolhe uma palavra-passe mais longa, com letras e números.",
  email_address_invalid: "O endereço de email não é válido.",
  validation_failed: "Verifica se os dados introduzidos estão corretos.",
  signup_disabled: "De momento não é possível criar novas contas.",

  // Recuperação e alteração da palavra-passe
  same_password: "A nova palavra-passe tem de ser diferente da anterior.",
  user_not_found: "Não existe nenhuma conta associada a este email.",
  otp_expired:
    "O link expirou ou já foi utilizado. Pede um novo email de recuperação.",

  // Sessão
  session_not_found: "A tua sessão expirou. Inicia sessão novamente.",
  session_expired: "A tua sessão expirou. Inicia sessão novamente.",
  refresh_token_not_found: "A tua sessão expirou. Inicia sessão novamente.",
  bad_jwt: "A tua sessão expirou. Inicia sessão novamente.",

  // Limites de pedidos
  over_email_send_rate_limit:
    "Foram enviados demasiados emails. Aguarda algum tempo antes de tentar novamente.",
  over_request_rate_limit:
    "Demasiadas tentativas. Aguarda alguns minutos e tenta novamente.",
};

// Reconhece a mensagem em inglês quando o erro não tem código
const MESSAGE_PATTERNS: [RegExp, string][] = [
  [/invalid login credentials/i, MESSAGES.invalid_credentials],
  [/email not confirmed/i, MESSAGES.email_not_confirmed],
  [/already registered|already exists/i, MESSAGES.user_already_exists],
  [/password should|weak password/i, MESSAGES.weak_password],
  [/different from the old password/i, MESSAGES.same_password],
  [/expired|invalid.*link/i, MESSAGES.otp_expired],
  [/rate limit/i, MESSAGES.over_request_rate_limit],
  [/invalid.*email|email.*invalid/i, MESSAGES.email_address_invalid],
  [/network|fetch/i, "Não foi possível contactar o servidor. Verifica a ligação à internet."],
];

// Mensagem para erros não reconhecidos
const DEFAULT_MESSAGE = "Ocorreu um erro inesperado. Tenta novamente.";

// Devolve a mensagem em português a mostrar ao utilizador
export function getAuthErrorMessage(error: AuthError | Error | null): string {
  if (!error) {
    return DEFAULT_MESSAGE;
  }

  // Falha de rede ou servidor indisponível
  if (error.name === "AuthRetryableFetchError") {
    return "Não foi possível contactar o servidor. Verifica a ligação à internet.";
  }

  const code = "code" in error ? error.code : undefined;

  if (code && MESSAGES[code]) {
    return MESSAGES[code];
  }

  const match = MESSAGE_PATTERNS.find(([pattern]) =>
    pattern.test(error.message),
  );

  return match ? match[1] : DEFAULT_MESSAGE;
}
