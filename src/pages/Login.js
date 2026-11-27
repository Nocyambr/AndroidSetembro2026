import { ScrollView, View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { styles } from "./Login.styles";
import { CustomInput } from "../components/CustomInput";
import { useAuth } from "../context/AuthContext";

export function Login({ navigation }) {
  const { loginUser, loginDemo } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function handleLogin() {
    setErro("");
    if (!email.trim() || !senha.trim()) {
      setErro("Informe seu e-mail e senha.");
      return;
    }

    const result = loginUser({ email, password: senha });
    if (!result.ok) {
      setErro(result.error);
      return;
    }

    navigation.replace("Dashboard");
  }

  function handleDemo() {
    loginDemo();
    navigation.replace("Dashboard");
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#090d16" }}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.headerBox}>
          <Text style={styles.titulo}>ENTRAR</Text>
          <Text style={styles.subtitulo}>Acesse seus treinos no Swim Tracker</Text>
        </View>

        <View style={styles.formCard}>
          {erro ? (
            <View style={styles.erroBox}>
              <Text style={styles.erroText}>{erro}</Text>
            </View>
          ) : null}

          <CustomInput
            label="E-MAIL"
            placeholder="maycon@aluno.senai.br"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          <CustomInput
            label="SENHA"
            placeholder="******"
            secureTextEntry={true}
            value={senha}
            onChangeText={setSenha}
          />

          <TouchableOpacity
            style={styles.botaoEntrar}
            activeOpacity={0.75}
            onPress={handleLogin}
          >
            <Text style={styles.textoEntrar}>ENTRAR NO DASHBOARD</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoDemo}
            activeOpacity={0.75}
            onPress={handleDemo}
          >
            <Text style={styles.textoDemo}>ENTRAR COM CONTA DE DEMONSTRAÇÃO</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoVoltar}
            activeOpacity={0.7}
            onPress={() => navigation.navigate("Cadastro")}
          >
            <Text style={styles.textoBotao}>Não tem conta? Criar cadastro</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
