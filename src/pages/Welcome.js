import {
  Text,
  View,
  ImageBackground,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./Welcome.styles";

export function Welcome({ navigation }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#090d16" }}>
      <ImageBackground
        source={require("../../assets/fundo.jpg")}
        resizeMode="cover"
        style={styles.background}
      >
        <View style={styles.overlay}>
          <View style={styles.container}>
            <StatusBar
              translucent
              backgroundColor="transparent"
              barStyle="light-content"
            />
            <View style={styles.subtitulo}>
              <Text style={styles.eyebrow}>SENAI · MOBILE</Text>
              <Text style={styles.titulo}>Swim Tracker</Text>
              <Text style={styles.descricao}>
                Organize seus equipamentos, próximas aulas e evolução dentro da piscina.
              </Text>

              <TouchableOpacity
                style={styles.botaoPrimario}
                activeOpacity={0.8}
                onPress={() => navigation.navigate("Cadastro")}
              >
                <Text style={styles.textoBotaoPrimario}>COMEÇAR</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.botaoSecundario}
                activeOpacity={0.8}
                onPress={() => navigation.navigate("Login")}
              >
                <Text style={styles.textoBotaoSecundario}>JÁ TENHO CONTA</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}
