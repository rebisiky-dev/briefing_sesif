import { useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, Text, TextInput, View, Alert, ActivityIndicator } from "react-native";
import { useState } from "react";
import * as SecureStore from "expo-secure-store"; // Pour stocker le token JWT
import Logo from "../../assets/logo.png";

export default function LoginScreen() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = "http://192.168.88.241:5000/api/employee-auth/login"; // ⚡ Endpoint correct

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Erreur", "Veuillez renseigner vos identifiants");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login: username, mot_de_passe: password }), // ⚡ correspond à ton body dans NestJS
      });

      const data = await res.json();

      if (res.ok && data.access_token) {
        // Stocker le token JWT
        await SecureStore.setItemAsync("jwt_token", data.access_token);

        // Stocker l'employé (optionnel)
        await SecureStore.setItemAsync("current_employee", JSON.stringify(data.employee));

        // Redirection vers briefing
        router.push("/pc/objectif");
      } else {
        Alert.alert("Erreur", data.message || "Identifiants incorrects");
      }
    } catch (err) {
      console.error("Erreur login:", err);
      Alert.alert("Erreur", "Impossible de se connecter au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={Logo} style={styles.icon} resizeMode="contain" />
      <Text style={styles.title}>BRIEFING SECURITE</Text>
      <Text style={styles.subtitle}>Sécurité chantier – Tunnel SESiF</Text>

      <View style={styles.alertBox}>
        <Text style={styles.alertText}>
          ⏰ Tous les briefings doivent être réalisés <Text style={styles.bold}>AVANT</Text> le démarrage des travaux
        </Text>
      </View>

      {/* LOGIN FORM */}
      <TextInput
        style={styles.input}
        placeholder="Login"
        placeholderTextColor="#ccc"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Mot de passe"
        placeholderTextColor="#ccc"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Pressable style={styles.button} onPress={handleLogin} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Se connecter</Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#0D47A1",
  },
  icon: { width: 180, height: 180, alignSelf: "center", marginBottom: 10 },
  title: { fontSize: 26, fontWeight: "bold", textAlign: "center", color: "#FFFFFF", marginBottom: 4 },
  subtitle: { fontSize: 16, textAlign: "center", color: "#E3F2FD", marginBottom: 25 },
  alertBox: { backgroundColor: "#FFFFFF", borderLeftWidth: 6, borderLeftColor: "#FB8C00", padding: 14, borderRadius: 12, marginBottom: 35 },
  alertText: { fontSize: 15, color: "#263238", textAlign: "center" },
  bold: { fontWeight: "bold" },
  input: {
    backgroundColor: "#1E3C72",
    color: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#FB8C00",
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
    elevation: 3,
  },
  buttonText: { color: "#FFFFFF", fontSize: 17, fontWeight: "bold", textAlign: "center" },
});