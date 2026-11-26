/*
  ARQUIVO: src/utils/counter.ts

  OBJETIVO:
  Guardar constantes e funções auxiliares
  usadas pelo contador de metas.
*/

// Quantidade de chamadas considerada como meta diária.
export const DAILY_GOAL = 10;

// Limite de caracteres do campo de nome.
export const MAX_NAME_LENGTH = 30;

// Abaixo desta largura a tela é considerada pequena.
export const SMALL_SCREEN_WIDTH = 360;

// Monta a mensagem de boas-vindas de acordo com o nome digitado.
export function formatGreeting(nome: string): string {
  const nomeLimpo = nome.trim();

  if (!nomeLimpo) {
    return "Olá! Digite seu nome 👋";
  }

  return `Olá, ${nomeLimpo}! 👋`;
}
