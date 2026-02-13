import { View, Text, Pressable, ScrollView, StyleSheet,Image } from "react-native";
import { useRouter } from "expo-router";
import { useBriefing } from "../../context/BriefingContext";
import Logo from "../../assets/logo.png"; // adapte le chemin selon ton projet

export default function Recap() {
  const { data, update } = useBriefing();
  const router = useRouter();

  const ok =
    data.projet &&
    data.lieu &&
    data.site &&
    data.intervenants.length > 0 &&
    data.objectif &&
    data.risques.length > 0 &&
    data.mesures.length > 0;

  // Pour afficher une ligne vide si moins de 6 intervenants
  const intervenantsList = [...data.intervenants];
  while (intervenantsList.length < 6) intervenantsList.push("");

  return (
    <ScrollView style={styles.container}>
       <Image
              source={Logo}
              style={styles.icon}
              resizeMode="contain"
            />
           
      <Text style={styles.header}>BRIEFING</Text>

      {/* DATE / PROJET / CLIENT */}
      <View style={styles.row}>
        <Text style={styles.label}>DATE :</Text>
        <Text style={styles.value}>{data.date || "_____________________"}</Text>
        <Text style={styles.label}>PROJET / CLIENT :</Text>
        <Text style={styles.value}>{data.projet || "_____________________"}</Text>
      </View>

      {/* LIEUX / SITE */}
      <View style={styles.row}>
        <Text style={styles.label}>LIEU :</Text>
        <Text style={styles.value}>{data.lieu || "_____________________"}</Text>
        <Text style={styles.label}>SITE :</Text>
        <Text style={styles.value}>{data.site || "_____________________"}</Text>
      </View>

      {/* INTERVENANTS */}
      <Text style={styles.sectionTitle}>Intervenants</Text>
      {intervenantsList.map((i, idx) => (
        <View key={idx} style={styles.line}>
          <Text style={styles.lineValue}>{i || "___________________________________"}</Text>
          <Text style={styles.lineValue}>___________________________________</Text>
        </View>
      ))}

      {/* OBJECTIF */}
      <Text style={styles.sectionTitle}>OBJECTIF de la journée ou nuit :</Text>
      <View style={styles.textBlock}>
        <Text style={styles.textValue}>
          {data.objectif || "_________________________________________________________________________________________"}
        </Text>
      </View>

      {/* RISQUES */}
      <Text style={styles.sectionTitle}>RISQUES</Text>
      {Array.from({ length: 7 }).map((_, idx) => (
        <Text key={idx} style={styles.lineValue}>
          {data.risques[idx] || "__________________________________________"}
        </Text>
      ))}

      {/* MESURES */}
      <Text style={styles.sectionTitle}>MESURE DE PROTECTION A METTRE EN PLACE</Text>
      {Array.from({ length: 7 }).map((_, idx) => (
        <Text key={idx} style={styles.lineValue}>
          {data.mesures[idx] || "__________________________________________"}
        </Text>
      ))}

      {/* NAVIGATION */}
      <View style={styles.nav}>
        {/* BOUTON PRÉCÉDENT */}
        <Pressable
          onPress={() => router.push("/mesures")}
          style={styles.prevBtn}
        >
          <Text style={styles.prevText}>⬅ PRÉCÉDENT</Text>
        </Pressable>

        {/* BOUTON PDF */}
        <Pressable
          disabled={!ok}
          style={[styles.nextBtn, { backgroundColor: ok ? "#2E7D32" : "#9E9E9E" }]}
          onPress={() => {
            update({ valide: true, heureValidation: new Date().toISOString() });
            router.push("/envoi");
          }}
        >
          <Text style={styles.nextText}>📤 GÉNÉRER PDF & ENVOYER</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#0D47A1", // fond bleu HSE
  },
  icon: {
  width: 80,       // taille adaptée
  height: 80,
  alignSelf: "center",
  marginBottom: 6, // réduit l'espace entre l'image et le texte
},
header: {
  fontSize: 26,
  fontWeight: "bold",
  color: "#E3F2FD",
  textAlign: "center",
  marginBottom: 20, // espace après le titre
},

  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 12,
  },
  label: {
    fontWeight: "600",
    color: "#E3F2FD",
    marginRight: 6,
    width: 100,
  },
  value: {
    color: "#FFF",
    flex: 1,
    marginRight: 12,
    textDecorationLine: "underline",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFF3E0",
    marginTop: 16,
    marginBottom: 6,
  },
  line: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  lineValue: {
    color: "#FFF",
    width: "48%",
    textDecorationLine: "underline",
  },
  textBlock: {
    borderBottomWidth: 1,
    borderBottomColor: "#FFF",
    marginBottom: 12,
    paddingBottom: 60, // hauteur approximative pour remplir lignes
  },
  textValue: { color: "#FFF" },
  nav: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
    marginBottom: 30,
  },
  prevBtn: {
    flex: 1,
    marginRight: 8,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: "#1565C0",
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
  },
  nextText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 0.5,
  },
});
