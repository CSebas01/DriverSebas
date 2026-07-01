import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
} from "react-native";

import api from "@/services/api";

export default function HomeScreen() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [resultado, setResultado] = useState<any>(null);

  async function solicitarViaje() {
    if (!input.trim()) return;

    try {
      setLoading(true);

      const response = await api.post(
  "/webhook/845f8be5-caff-492d-ad91-0a48becdccad",
  {
    input,
    sessionId: "mike_12345",
  }
);

console.log("Respuesta completa:", response.data);

const data = Array.isArray(response.data)
  ? response.data[0]
  : response.data;

console.log("Objeto que se mostrará:", data);

setResultado(data);
    } catch (error) {
      console.log(error);
      alert("No fue posible conectar con n8n.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Solicitar viaje</Text>

      <TextInput
        style={styles.input}
        placeholder="A dónde vamos?..."
        value={input}
        onChangeText={setInput}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={solicitarViaje}
        disabled={loading}
      >
        <Text style={styles.buttonText}>Solicitar</Text>
      </TouchableOpacity>

      {loading && (
        <ActivityIndicator
          size="large"
          style={{ marginTop: 30 }}
        />
      )}

      {resultado && (
        <View style={styles.card}>
          <Text style={styles.subtitle}>Mensaje</Text>
          <Text>{resultado.mensaje}</Text>

          <Text style={styles.subtitle}>
            Conductor
          </Text>
          <Text>{resultado.conductor}</Text>

          <Text style={styles.subtitle}>Auto</Text>
          <Text>{resultado.auto}</Text>

          <Text style={styles.subtitle}>
            Distancia
          </Text>
          <Text>{resultado.distancia} km</Text>

          <Text style={styles.subtitle}>
            Tiempo estimado
          </Text>
          <Text>{resultado.tiempo}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  card: {
    marginTop: 30,
    backgroundColor: "#F3F4F6",
    padding: 20,
    borderRadius: 10,
  },

  subtitle: {
    marginTop: 12,
    fontWeight: "bold",
    fontSize: 16,
  },
});
