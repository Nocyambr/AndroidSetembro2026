import { ScrollView, View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { styles } from "./Cadastro.styles";
import { CustomInput } from "../components/CustomInput";
import { useAuth } from "../context/AuthContext";

export function Cadastro({ navigation }) {
  const { registerUser } = useAuth();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");

  function handleCadastro() {
    setErro("");

    if (!nome.trim() || !email.trim() || !senha.trim() || !confirmarSenha.trim()) {
      setErro("Por favor, preencha todos os campos do formulário.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setErro("Digite um endereço de e-mail válido.");
      return;
    }

    if (senha.length < 6) {
      setErro("A senha deve conter no mínimo 6 caracteres.");
      return;
    }

    if (senha !== confirmarSenha) {
      setErro("A confirmação da senha não confere com a senha digitada.");
      return;
    }

    const result = registerUser({ name: nome, email, password: senha });
    if (!result.ok) {
      setErro(result.error);
      return;
    }

    navigation.replace("Dashboard");
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#090d16" }}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.headerBox}>
          <Text style={styles.titulo}>CRIAR CONTA</Text>
          <Text style={styles.subtitulo}>
            Preencha os dados para começar no Swim Tracker
          </Text>
        </View>

        <View style={styles.formCard}>
          {erro ? (
            <View
              style={{
                backgroundColor: "rgba(239, 68, 68, 0.15)",
                borderColor: "#ef4444",
                borderWidth: 1,
                borderRadius: 8,
                padding: 12,
                marginBottom: 16,
              }}
            >
              <Text style={{ color: "#fca5a5", fontSize: 13 }}>{erro}</Text>
            </View>
          ) : null}

          <CustomInput
            label="NOME COMPLETO"
            placeholder="Ex: Maycon Santos"
            value={nome}
            onChangeText={setNome}
          />

          <CustomInput
            label="E-MAIL INSTITUCIONAL"
            placeholder="seu.nome@aluno.senai.br"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />

          <CustomInput
            label="SENHA"
            placeholder="Mínimo 6 caracteres"
            secureTextEntry={true}
            value={senha}
            onChangeText={setSenha}
          />

          <CustomInput
            label="CONFIRMAR SENHA"
            placeholder="Repita a senha"
            secureTextEntry={true}
            value={confirmarSenha}
            onChangeText={setConfirmarSenha}
          />

          <TouchableOpacity
            style={styles.botaoCadastro}
            activeOpacity={0.7}
            onPress={handleCadastro}
          >
            <Text style={styles.textoBotao}>CADASTRAR</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.linkLogin}
            onPress={() => navigation.navigate("Login")}
          >
            <Text style={styles.textoLink}>Já tem uma conta? Fazer Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
