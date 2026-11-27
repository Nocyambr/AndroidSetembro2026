import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#090d16",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  headerBox: {
    alignItems: "center",
    marginBottom: 28,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#00d2ff",
    marginBottom: 6,
  },
  subtitulo: {
    fontSize: 14,
    color: "#cbd5e1",
  },
  formCard: {
    backgroundColor: "#131c2e",
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1e293b",
    width: "100%",
    maxWidth: 460,
    alignSelf: "center",
  },
  erroBox: {
    backgroundColor: "rgba(239, 68, 68, 0.15)",
    borderColor: "#ef4444",
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  erroText: {
    color: "#fca5a5",
    fontSize: 13,
  },
  botaoEntrar: {
    backgroundColor: "#00d2ff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 8,
    marginBottom: 10,
  },
  textoEntrar: {
    color: "#090d16",
    fontWeight: "bold",
    fontSize: 14,
    letterSpacing: 0.6,
  },
  botaoDemo: {
    backgroundColor: "#1e293b",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 16,
  },
  textoDemo: {
    color: "#7dd3fc",
    fontWeight: "700",
    fontSize: 12,
    letterSpacing: 0.5,
  },
  botaoVoltar: {
    alignItems: "center",
    paddingVertical: 6,
  },
  textoBotao: {
    color: "#ffffff",
    fontSize: 14,
    textDecorationLine: "underline",
  },
});
