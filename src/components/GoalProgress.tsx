/*
  ARQUIVO: src/components/GoalProgress.tsx

  OBJETIVO:
  Mostrar o progresso do contador em relação à meta diária.
*/

import { Text, View } from "react-native";

import { styles } from "../../styles";

type GoalProgressProps = {
  contador: number;
  meta: number;
  progresso: number;
  textColor: string;
  subtitleColor: string;
  progressTrackColor: string;
};

export function GoalProgress({
  contador,
  meta,
  progresso,
  textColor,
  subtitleColor,
  progressTrackColor,
}: GoalProgressProps) {
  const percentual = Math.round(progresso * 100);
  const metaAtingida = contador >= meta;

  return (
    <View>
      <View style={styles.linhaMeta}>
        <Text style={[styles.rotulo, { color: textColor }]}>Meta diária</Text>
        <Text style={[styles.rotulo, { color: subtitleColor }]}>
          {contador} / {meta}
        </Text>
      </View>

      <View
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: 100, now: percentual }}
        style={[styles.barraFundo, { backgroundColor: progressTrackColor }]}
      >
        <View
          style={[
            styles.barraProgresso,
            { width: `${percentual}%` },
          ]}
        />
      </View>

      <Text style={[styles.textoProgresso, { color: subtitleColor }]}>
        {percentual}% da meta
      </Text>

      {metaAtingida && (
        <Text style={styles.mensagem}>Meta diária atingida! 🎉</Text>
      )}
    </View>
  );
}
