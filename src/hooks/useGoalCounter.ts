/*
  ARQUIVO: src/hooks/useGoalCounter.ts

  OBJETIVO:
  Concentrar toda a lógica do contador de metas:
  nome do usuário, contador, tema atual e progresso.

  O estado é salvo no AsyncStorage para continuar
  disponível quando o aplicativo for aberto novamente.
*/

import { useCallback, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { THEME_ORDER, type ThemeName } from "../constants/themes";

const STORAGE_KEY = "@contador-de-metas/estado";

type SavedState = {
  nome: string;
  contador: number;
  temaAtual: ThemeName;
};

function isThemeName(valor: unknown): valor is ThemeName {
  return (
    typeof valor === "string" &&
    (THEME_ORDER as readonly string[]).includes(valor)
  );
}

function parseSavedState(raw: string | null): SavedState | null {
  if (!raw) {
    return null;
  }

  try {
    const dados = JSON.parse(raw) as Partial<SavedState>;

    return {
      nome: typeof dados.nome === "string" ? dados.nome : "",
      contador:
        typeof dados.contador === "number" && Number.isFinite(dados.contador)
          ? Math.max(0, Math.trunc(dados.contador))
          : 0,
      temaAtual: isThemeName(dados.temaAtual) ? dados.temaAtual : "light",
    };
  } catch {
    return null;
  }
}

export function useGoalCounter(meta: number) {
  const [nome, setNome] = useState("");
  const [contador, setContador] = useState(0);
  const [temaAtual, setTemaAtual] = useState<ThemeName>("light");
  const [isReady, setIsReady] = useState(false);

  // Carrega o estado salvo assim que o hook é montado.
  useEffect(() => {
    let ativo = true;

    async function carregar() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        const salvo = parseSavedState(raw);

        if (!ativo) {
          return;
        }

        if (salvo) {
          setNome(salvo.nome);
          setContador(salvo.contador);
          setTemaAtual(salvo.temaAtual);
        }
      } catch {
        // Se a leitura falhar, o app segue com os valores padrão.
      } finally {
        if (ativo) {
          setIsReady(true);
        }
      }
    }

    carregar();

    return () => {
      ativo = false;
    };
  }, []);

  // Salva o estado sempre que algo muda, após a leitura inicial.
  useEffect(() => {
    if (!isReady) {
      return;
    }

    const estado: SavedState = { nome, contador, temaAtual };

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(estado)).catch(() => {
      // Falhas de escrita não devem interromper o uso do app.
    });
  }, [nome, contador, temaAtual, isReady]);

  const increment = useCallback(() => {
    setContador((atual) => atual + 1);
  }, []);

  const decrement = useCallback(() => {
    setContador((atual) => Math.max(0, atual - 1));
  }, []);

  const reset = useCallback(() => {
    setContador(0);
  }, []);

  const toggleTheme = useCallback(() => {
    setTemaAtual((atual) => {
      const indice = THEME_ORDER.indexOf(atual);
      return THEME_ORDER[(indice + 1) % THEME_ORDER.length];
    });
  }, []);

  const progresso = useMemo(() => {
    if (!Number.isFinite(meta) || meta <= 0) {
      return 0;
    }

    return Math.min(contador / meta, 1);
  }, [contador, meta]);

  return {
    nome,
    setNome,
    contador,
    temaAtual,
    progresso,
    isReady,
    increment,
    decrement,
    reset,
    toggleTheme,
  };
}
