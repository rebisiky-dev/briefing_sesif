import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useBriefing } from "../../context/BriefingContext";

export default function Intervenants() {
  const { data, update } = useBriefing();
  const router = useRouter();

  const add = () => update({ intervenants: [...data.intervenants, ""] });

  const remove = (i: number) => {
    const list = data.intervenants.filter((_, idx) => idx !== i);
    update({ intervenants: list });
  };

  const setValue = (i: number, v: string) => {
    const list = [...data.intervenants];
    list[i] = v;
    update({ intervenants: list });
  };

  const valid =
    data.intervenants.length > 0 &&
    data.intervenants.every((i) => i.trim().length > 0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👷 Intervenants</Text>
      <Text style={styles.subtitle}>
        Au moins un intervenant est obligatoire
      </Text>

      {data.intervenants.map((v, i) => (
        <View key={i} style={styles.row}>
          <TextInput
            style={styles.input}
            placeholder="Nom / Prénom"
            placeholderTextColor="#999"
            value={v}
            onChangeText={(t) => setValue(i, t)}
          />

          <Pressable onPress={() => remove(i)} style={styles.removeBtn}>
            <Text style={styles.removeText}>✖</Text>
          </Pressable>
        </View>
      ))}

      {/* AJOUT */}
      <Pressable onPress={add} style={styles.addBtn}>
        <Text style={styles.addText}>➕ Ajouter un intervenant</Text>
      </Pressable>

      {/* NAVIGATION */}
      <View style={styles.nav}>
        {/* BOUTON PRÉCÉDENT */}
        <Pressable
          onPress={() => router.push("/infos")}
          style={styles.prevBtn}
        >
          <Text style={styles.prevText}>⬅ PRÉCÉDENT</Text>
        </Pressable>

        {/* BOUTON SUIVANT */}
        <Pressable
          disabled={!valid}
          onPress={() => router.push("/objectif")}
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
    backgroundColor: "#0D47A1", // Fond bleu charte HSE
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
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  input: {
    flex: 1,
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#CCC",
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
  },
  removeBtn: {
    marginLeft: 10,
    backgroundColor: "#FFEBEE",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  removeText: {
    fontSize: 18,
    color: "#C62828",
    fontWeight: "bold",
  },
  addBtn: {
    marginTop: 10,
    marginBottom: 30,
    padding: 14,
    borderRadius: 8,
    backgroundColor: "#E3F2FD",
  },
  addText: {
    color: "#1565C0",
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
  },
  nav: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: "auto",
  },
  prevBtn: {
    flex: 1,
    paddingVertical: 18,
    borderRadius: 12,
    backgroundColor: "#1565C0",
    marginRight: 8,
  },
  prevText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  nextBtn: {
    flex: 1,
    paddingVertical: 18,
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
