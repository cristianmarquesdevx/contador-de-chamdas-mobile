/*
  ARQUIVO: src/components/ActionButtons.tsx

  OBJETIVO:
  Reunir os botões de ação do contador:
  diminuir, aumentar, zerar e trocar de tema.
*/

import { Pressable, Text, View } from "react-native";

import { styles } from "../../styles";

type ActionButtonsProps = {
  isZero: boolean;
  nextThemeLabel: string;
  onDecrement: () => void;
  onIncrement: () => void;
  onReset: () => void;
  onToggleTheme: () => void;
};

export function ActionButtons({
  isZero,
  nextThemeLabel,
  onDecrement,
  onIncrement,
  onReset,
  onToggleTheme,
}: ActionButtonsProps) {
  return (
    <View>
      <View style={styles.linhaBotoes}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Diminuir uma chamada"
          accessibilityState={{ disabled: isZero }}
          disabled={isZero}
          onPress={onDecrement}
          style={[
            styles.botao,
            styles.botaoMenos,
            isZero && styles.botaoDesabilitado,
          ]}
        >
          <Text style={styles.textoBotao}>-1</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Somar uma chamada"
          onPress={onIncrement}
          style={[styles.botao, styles.botaoMais]}
        >
          <Text style={styles.textoBotao}>+1</Text>
        </Pressable>
      </View>

      <View style={styles.linhaBotoes}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Zerar o contador"
          accessibilityState={{ disabled: isZero }}
          disabled={isZero}
          onPress={onReset}
          style={[
            styles.botao,
            styles.botaoZerar,
            isZero && styles.botaoDesabilitado,
          ]}
        >
          <Text style={styles.textoBotao}>Zerar</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Trocar para o ${nextThemeLabel.toLowerCase()}`}
          onPress={onToggleTheme}
          style={[styles.botao, styles.botaoTema]}
        >
          <Text style={styles.textoBotao}>{nextThemeLabel}</Text>
        </Pressable>
      </View>
    </View>
  );
}
