/*
  ARQUIVO: colors.js

  OBJETIVO:
  Centralizar todas as cores do aplicativo.

  Assim, podemos mudar a identidade visual
  sem precisar procurar as cores em vários arquivos.
*/

export const colors = {
  // CORES PRINCIPAIS DO APLICATIVO
  primary: "#2563EB",
  success: "#16A34A",
  warning: "#F59E0B",
  purple: "#7C3AED",
  progress: "#22A447",
  buttonText: "#FFFFFF",
  shadow: "#000000",

  // PALETA DO TEMA CLARO
  light: {
    background: "#F1F5F9",
    surface: "#FFFFFF",
    title: "#2563EB",
    text: "#0F172A",
    subtitle: "#64748B",
    inputBackground: "#FFFFFF",
    border: "#CBD5E1",
    visor: "#EEF2FF",
    number: "#312E81",
    progressTrack: "#E2E8F0",
  },

  // PALETA DO TEMA ESCURO
  dark: {
    background: "#0F172A",
    surface: "#1E293B",
    title: "#2563EB",
    text: "#F8FAFC",
    subtitle: "#CBD5E1",
    inputBackground: "#0F172A",
    border: "#475569",
    visor: "#334155",
    number: "#FFFFFF",
    progressTrack: "#475569",
  },

  // PALETA DE TEMA PURPLE
  purpleTheme: {
    background: "#130D1F", // Fundo principal: roxo quase preto
    surface: "#211632", // Superfícies e cards
    title: "#2563EB",
    text: "#FAF7FF", // Texto principal
    subtitle: "#C4B5D8", // Texto secundário
    inputBackground: "#190F28", // Fundo dos campos
    border: "#49345F", // Bordas discretas
    visor: "#2D1B42", // Visor em roxo profundo
    number: "#FFFFFF", // Números
    progressTrack: "#49345F", // Trilha de progresso
  },

  // PALETA DO TEMA JÚLIO (CLI HACKER)
  julioTheme: {
    background: "#000000", // Fundo preto absoluto estilo terminal
    surface: "#060B06", // Card quase preto para contraste sutil
    title: "#39FF14", // Título em verde neon
    text: "#39FF14", // Texto principal em verde neon
    subtitle: "#22C55E", // Texto secundário em verde terminal
    inputBackground: "#020502", // Fundo do campo em preto profundo
    border: "#166534", // Borda verde discreta de terminal
    visor: "#091409", // Visor em verde escuro de console
    number: "#39FF14", // Número em verde neon
    progressTrack: "#0F2912", // Trilha de progresso em verde escuro
  },
};
