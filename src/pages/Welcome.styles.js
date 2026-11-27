import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  eyebrow: {
    color: "#38bdf8",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  titulo: {
    fontWeight: "bold",
    fontSize: 34,
    marginBottom: 12,
    color: "#ffffff",
    textAlign: "center",
  },
  descricao: {
    color: "#e2e8f0",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 28,
    maxWidth: 320,
  },
  subtitulo: {
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    borderRadius: 16,
    width: "100%",
    maxWidth: 400,
  },
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    width: "100%",
    backgroundColor: "rgba(9, 13, 22, 0.72)",
  },
  botaoPrimario: {
    width: "100%",
    backgroundColor: "#00d2ff",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },
  textoBotaoPrimario: {
    color: "#090d16",
    fontWeight: "800",
    fontSize: 15,
    letterSpacing: 0.8,
  },
  botaoSecundario: {
    width: "100%",
    backgroundColor: "rgba(19, 28, 46, 0.85)",
    borderWidth: 1,
    borderColor: "#334155",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  textoBotaoSecundario: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 14,
    letterSpacing: 0.5,
  },
});
