import { View, TextInput, Pressable, Text, StyleSheet } from "react-native"; 
import { useRouter } from "expo-router";
import { useBriefing } from "../../context/BriefingContext";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";

export default function Infos() {
  const { data, update } = useBriefing();
  const router = useRouter();

  // ================== DATE ==================
  const [showPicker, setShowPicker] = useState(false);
  const defaultDate = data.date ? new Date(data.date) : new Date();

  const valid =
    data.projet && data.lieu && data.site && data.jourNuit && data.date;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Informations du briefing</Text>

      {/* DATE */}
      <Text style={styles.label}>Date *</Text>
      <Pressable
        onPress={() => setShowPicker(true)}
        style={styles.input}
      >
        <Text style={{ color: "#0e0909" }}>
          {data.date
            ? new Date(data.date).toLocaleDateString()
            : new Date().toLocaleDateString()}
        </Text>
      </Pressable>
      {showPicker && (
        <DateTimePicker
          value={defaultDate}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowPicker(false);
            if (selectedDate) update({ date: selectedDate.toISOString() });
          }}
        />
      )}

      {/* PROJET */}
      <Text style={styles.label}>Projet / Client *</Text>
      <TextInput
        placeholder="Ex : Centrale solaire Tulear"
        placeholderTextColor="#999"
        style={styles.input}
        onChangeText={(v) => update({ projet: v })}
        value={data.projet}
      />

      {/* LIEU */}
      <Text style={styles.label}>Lieu *</Text>
      <TextInput
        placeholder="Ville / Zone"
        placeholderTextColor="#999"
        style={styles.input}
        onChangeText={(v) => update({ lieu: v })}
        value={data.lieu}
      />

      {/* SITE */}
      <Text style={styles.label}>Site *</Text>
      <TextInput
        placeholder="Nom du site"
        placeholderTextColor="#999"
        style={styles.input}
        onChangeText={(v) => update({ site: v })}
        value={data.site}
      />

      {/* JOUR / NUIT */}
      <Text style={styles.label}>Travail *</Text>
      <View style={styles.row}>
        <Pressable
          onPress={() => update({ jourNuit: "Jour" })}
          style={[
            styles.choice,
            data.jourNuit === "Jour" && styles.choiceActive,
          ]}
        >
          <Text style={styles.choiceText}>☀️ JOUR</Text>
        </Pressable>

        <Pressable
          onPress={() => update({ jourNuit: "Nuit" })}
          style={[
            styles.choice,
            data.jourNuit === "Nuit" && styles.choiceActive,
          ]}
        >
          <Text style={styles.choiceText}>🌙 NUIT</Text>
        </Pressable>
      </View>

      {/* BOUTON SUIVANT */}
      <Pressable
        disabled={!valid}
        onPress={() => router.push("/intervenants")}
        style={[
          styles.button,
          { backgroundColor: valid ? "#2E7D32" : "#9E9E9E" },
        ]}
      >
        <Text style={styles.buttonText}>SUIVANT ➜</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#0D47A1", // fond bleu charte HSE
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#FFFFFF",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
    color: "#E3F2FD",
  },
  input: {
    backgroundColor: "#FFF",
    borderWidth: 1,
    borderColor: "#CCC",
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    marginBottom: 16,
    color: "#0e0909",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  choice: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#999",
    padding: 16,
    borderRadius: 10,
    marginHorizontal: 5,
    alignItems: "center",
    backgroundColor: "#FFF",
  },
  choiceActive: {
    borderColor: "#FF9800",
    backgroundColor: "#FFF3E0",
  },
  choiceText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  button: {
    padding: 18,
    borderRadius: 10,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
