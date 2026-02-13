import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useBriefing } from "../../context/BriefingContext";

export default function Objectif() {
  const { data, update } = useBriefing();
  const router = useRouter();

  const valid = data.objectif && data.objectif.trim().length > 0;

  return (
    <View style={styles.container}>
      {/* TITRE */}
      <Text style={styles.title}>🎯 Objectif du jour / nuit</Text>
      <Text style={styles.subtitle}>
        Décrire clairement l’intervention prévue
      </Text>

      {/* CHAMP TEXTE */}
      <TextInput
        multiline
        numberOfLines={6}
        textAlignVertical="top"
        placeholder="Ex : Maintenance des équipements, contrôle sécurité, intervention voie ferrée..."
        placeholderTextColor="#999"
        style={styles.textarea}
        value={data.objectif}
        onChangeText={(v) => update({ objectif: v })}
      />

      {/* NAVIGATION */}
      <View style={styles.nav}>
        {/* BOUTON PRÉCÉDENT */}
        <Pressable
          onPress={() => router.push("/intervenants")}
          style={styles.prevBtn}
        >
          <Text style={styles.prevText}>⬅ PRÉCÉDENT</Text>
        </Pressable>

        {/* BOUTON SUIVANT */}
        <Pressable
          disabled={!valid}
          onPress={() => router.push("/risques")}
          style={[
            styles.nextBtn,
            { backgroundColor: valid ? "#2E7D32" : "#9E9E9E" },
          ]}
        >
          <Text style={styles.nextText}>SUIVANT ➜</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#0D47A1", // Bleu charte HSE
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#E3F2FD",
    marginBottom: 16,
  },
  textarea: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CCC",
    borderRadius: 10,
    padding: 16,
    fontSize: 16,
    minHeight: 140,
    color: "#0D47A1",
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: "auto",
  },
  prevBtn: {
    flex: 1,
    backgroundColor: "#1565C0", // Bleu foncé HSE
    paddingVertical: 16,
    borderRadius: 12,
    marginRight: 8,
  },
  prevText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  nextBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    marginLeft: 8,
  },
  nextText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 0.5,
  },
});
