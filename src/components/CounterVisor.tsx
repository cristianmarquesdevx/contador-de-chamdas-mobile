/*
  ARQUIVO: src/components/CounterVisor.tsx

  OBJETIVO:
  Exibir o número atual de chamadas registradas.
*/

import { Text, View } from "react-native";

import { styles } from "../../styles";

type CounterVisorProps = {
  contador: number;
  visorColor: string;
  subtitleColor: string;
  numberColor: string;
};

export function CounterVisor({
  contador,
  visorColor,
  subtitleColor,
  numberColor,
}: CounterVisorProps) {
  return (
    <View style={[styles.visor, { backgroundColor: visorColor }]}>
      <Text style={[styles.rotulo, { color: subtitleColor }]}>
        CHAMADAS HOJE
      </Text>

      <Text
        accessibilityLabel={`Contador de chamadas: ${contador}`}
        style={[styles.numero, { color: numberColor }]}
      >
        {contador}
      </Text>

      <Text style={[styles.dica, { color: subtitleColor }]}>
        {contador === 0
          ? "Toque em +1 para começar"
          : "Continue somando suas chamadas"}
      </Text>
    </View>
  );
}
