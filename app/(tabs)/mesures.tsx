import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { useBriefing } from "../../context/BriefingContext";
import { MESURES } from "../../utils/mesures";

export default function Mesures() {
  const { data, update } = useBriefing();
  const router = useRouter();

  const toggle = (m: string) => {
    update({
      mesures: data.mesures.includes(m)
        ? data.mesures.filter((x) => x !== m)
        : [...data.mesures, m],
    });
  };

  const valid = data.mesures.length > 0;

  return (
    <View style={styles.container}>
      {/* TITRE */}
      <Text style={styles.title}></Text>
      <Text style={styles.subtitle}>
        Sélectionner toutes les mesures mises en place
      </Text>

      {/* LISTE */}
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {MESURES.map((m) => {
          const selected = data.mesures.includes(m);
          return (
            <Pressable
              key={m}
              onPress={() => toggle(m)}
              style={[
                styles.item,
                selected ? styles.itemActive : styles.itemInactive,
              ]}
            >
              <Text style={styles.itemText}>
                {selected ? "✔ " : "☐ "}
                {m}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* NAVIGATION */}
      <View style={styles.nav}>
        {/* BOUTON PRÉCÉDENT */}
        <Pressable
          onPress={() => router.push("/risques")}
          style={styles.prevBtn}
        >
          <Text style={styles.prevText}>⬅ PRÉCÉDENT</Text>
        </Pressable>

        {/* BOUTON SUIVANT */}
        <Pressable
          disabled={!valid}
          onPress={() => router.push("/recap")}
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
    backgroundColor: "#0D47A1", // fond bleu HSE
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#E3F2FD",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#E3F2FD",
    marginBottom: 16,
  },
  list: {
    flex: 1,
  },
  item: {
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
  },
  itemActive: {
    backgroundColor: "#E8F5E9",
    borderColor: "#2E7D32",
  },
  itemInactive: {
    backgroundColor: "#FFFFFF",
    borderColor: "#CCC",
  },
  itemText: {
    fontSize: 15,
    color: "#020617",
    fontWeight: "500",
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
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
