import { useRouter, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View, ActivityIndicator } from "react-native";
import { useEffect, useState } from "react";
import { useBriefing } from "../../../context/BriefingContext";

export default function MesureScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { data, setMesures } = useBriefing();

  // 🔹 Récupérer les risques sélectionnés depuis params ou context
  const selectedRisques = params?.selected
    ? JSON.parse(params.selected as string)
    : data.risques || [];

  const [mesures, setMesuresState] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const API_URL = "http://192.168.88.241:5000/api/mesures/par-risque";

  useEffect(() => {
    const fetchMesures = async () => {
      try {
        if (!selectedRisques || selectedRisques.length === 0) {
          setMesuresState([]);
          setLoading(false);
          return;
        }

        const results = await Promise.all(
          selectedRisques.map((r: any) =>
            fetch(`${API_URL}/${r.id}`).then(res => res.json())
          )
        );

        const merged = results.flat();
        const uniqueMesures = Array.from(new Map(merged.map(m => [m.id, m])).values());
        setMesuresState(uniqueMesures);

        // Pré-sélection des mesures déjà présentes dans le contexte
        const selectedIds = data.mesures.map((m: any) => m.id);
        const preSelected = uniqueMesures.filter(m => selectedIds.includes(m.id));
        setMesures(preSelected);
      } catch (err) {
        console.error("Erreur fetch mesures:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMesures();
  }, [selectedRisques]);

  const toggleSelectMesure = (m: any) => {
    const isSelected = data.mesures.find((o: any) => o.id === m.id);
    let newSelection;
    if (isSelected) {
      newSelection = data.mesures.filter((o: any) => o.id !== m.id);
    } else {
      newSelection = [...data.mesures, m];
    }
    setMesures(newSelection); // 🔹 stockage direct dans le contexte
  };

  const handleNext = () => {
    router.push("../pc/photo"); // le contexte contient déjà les mesures sélectionnées
  };

  const handlePrev = () => {
    router.push("../pc/risque"); // pas besoin de passer les risques, contexte utilisé
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 70 }}>
      <Text style={styles.title}>Mesures de prévention</Text>

      {mesures.length === 0 ? (
        <Text style={styles.text}>Aucune mesure disponible</Text>
      ) : (
        mesures.map((m) => {
          const selected = data.mesures.find((o: any) => o.id === m.id);
          return (
            <Pressable
              key={m.id}
              style={[styles.button, selected && styles.buttonSelected]}
              onPress={() => toggleSelectMesure(m)}
            >
              <Text style={[styles.buttonText, selected && styles.buttonTextSelected]}>
                {selected ? "✔ " : ""}{m.description}
              </Text>
            </Pressable>
          );
        })
      )}

      <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 20 }}>
        <Pressable style={styles.prevButton} onPress={handlePrev}>
          <Text style={styles.nextButtonText}>Précédent</Text>
        </Pressable>

        <Pressable
          style={[styles.nextButton, data.mesures.length === 0 && { opacity: 0.5 }]}
          onPress={handleNext}
          disabled={data.mesures.length === 0}
        >
          <Text style={styles.nextButtonText}>Suivant</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0D47A1" },
  loader: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0D47A1" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, color: "#fff" },
  text: { color: "#fff", marginTop: 5 },
  button: { backgroundColor: "#f0f0f0", paddingVertical: 15, paddingHorizontal: 20, borderRadius: 12, marginBottom: 12 },
  buttonSelected: { backgroundColor: "#FFA500" },
  buttonText: { fontSize: 18, color: "#111" },
  buttonTextSelected: { color: "#fff", fontWeight: "bold" },
  nextButton: { flex: 1, backgroundColor: "#FFA500", paddingVertical: 15, paddingHorizontal: 20, borderRadius: 12, alignItems: "center", marginLeft: 10 },
  prevButton: { flex: 1, backgroundColor: "#888888", paddingVertical: 15, paddingHorizontal: 20, borderRadius: 12, alignItems: "center", marginRight: 10 },
  nextButtonText: { fontSize: 18, color: "#fff", fontWeight: "bold" },
});