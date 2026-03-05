import { View, Text, Pressable, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";
import Logo from "../../assets/logo.png"; // adapte le chemin selon ton projet

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* ===== HEADER (LOGO + TITRE) ===== */}
      <Image
        source={Logo}
        style={styles.icon}
        resizeMode="contain"
      />
      <Text style={styles.title}>BRIEFING EPI</Text>
      <Text style={styles.subtitle}>Équipements de Protection Individuelle (EPI)</Text>

      {/* MESSAGE HSE */}
      <View style={styles.alertBox}>
        <Text style={styles.alertText}>
          ⏰ À remplir <Text style={styles.bold}>AVANT</Text> le démarrage des travaux
        </Text>
      </View>

      {/* BOUTON */}
      <Pressable
        style={styles.button}
        onPress={() => router.push("/epi")}
      >
        <Text style={styles.buttonText}>COMMENCER LE BRIEFING</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#0D47A1", // BLEU CHARTE
  },

  icon: {
    width: 180,        // largeur du logo
    height: 180,       // hauteur du logo
    alignSelf: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    color: "#FFFFFF",
    letterSpacing: 1,
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#E3F2FD",
    marginBottom: 30,
  },

  alertBox: {
    backgroundColor: "#FFFFFF",
    borderLeftWidth: 6,
    borderLeftColor: "#FB8C00",
    padding: 14,
    borderRadius: 12,
    marginBottom: 40,
  },

  alertText: {
    fontSize: 15,
    color: "#263238",
    textAlign: "center",
    lineHeight: 22,
  },

  bold: {
    fontWeight: "bold",
  },

  button: {
    backgroundColor: "#FB8C00", // ORANGE LOGO
    paddingVertical: 18,
    borderRadius: 14,
    elevation: 3,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 0.8,
  },
});
