/*
  ARQUIVO: src/constants/themes.ts

  OBJETIVO:
  Configurar os temas disponíveis no aplicativo.

  Cada tema aponta para uma paleta definida em colors.js
  e informa qual será o próximo tema ao tocar no botão.
*/

import { colors } from "../../colors";

export const THEME_ORDER = ["light", "dark", "purple", "julio"] as const;

export type ThemeName = (typeof THEME_ORDER)[number];

export type ThemePalette = (typeof colors)["light"];

type ThemeConfig = {
  palette: ThemePalette;
  statusBarStyle: "auto" | "inverted" | "light" | "dark";
  nextLabel: string;
};

export const THEME_CONFIG: Record<ThemeName, ThemeConfig> = {
  light: {
    palette: colors.light,
    statusBarStyle: "dark",
    nextLabel: "Tema Escuro",
  },
  dark: {
    palette: colors.dark,
    statusBarStyle: "light",
    nextLabel: "Tema Roxo",
  },
  purple: {
    palette: colors.purpleTheme,
    statusBarStyle: "light",
    nextLabel: "Tema Júlio",
  },
  julio: {
    palette: colors.julioTheme,
    statusBarStyle: "light",
    nextLabel: "Tema Claro",
  },
};
