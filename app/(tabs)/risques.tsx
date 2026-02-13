import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useBriefing } from "../../context/BriefingContext";
import { RISQUES } from "../../utils/risques";

export default function Risques() {
  const { data, update } = useBriefing();
  const router = useRouter();

  const toggle = (r: string) => {
    update({
      risques: data.risques.includes(r)
        ? data.risques.filter(x => x !== r)
        : [...data.risques, r],
    });
  };

  const valid = data.risques.length > 0;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.inner}>

        {/* TITRE */}
        <Text style={styles.title}></Text>

        {/* LISTE DES RISQUES */}
        {RISQUES.map(r => {
          const selected = data.risques.includes(r);
          return (
            <Pressable
              key={r}
              onPress={() => toggle(r)}
              style={[
                styles.risqueBtn,
                selected && styles.risqueSelected
              ]}
            >
              <Text style={styles.risqueText}>{r}</Text>
            </Pressable>
          );
        })}

        {/* NAVIGATION */}
        <View style={styles.nav}>
          {/* BOUTON PRÉCÉDENT */}
          <Pressable
            onPress={() => router.push("/objectif")}
            style={styles.prevBtn}
          >
            <Text style={styles.prevText}>⬅ PRÉCÉDENT</Text>
          </Pressable>

          {/* BOUTON SUIVANT */}
          <Pressable
            disabled={!valid}
            onPress={() => router.push("/mesures")}
            style={[
              styles.nextBtn,
              { backgroundColor: valid ? "#2E7D32" : "#9E9E9E" },
            ]}
          >
            <Text style={styles.nextText}>SUIVANT ➜</Text>
          </Pressable>
        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D47A1", // fond bleu HSE
  },
  inner: {
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#E3F2FD",
  },
  risqueBtn: {
    padding: 14,
    marginVertical: 6,
    borderRadius: 10,
    backgroundColor: "#E5E7EB",
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
  risqueSelected: {
    backgroundColor: "#fee2e2",
    borderColor: "#dc2626",
    borderWidth: 1.5,
  },
  risqueText: {
    fontSize: 15,
    color: "#020617",
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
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
  },
});
