import { useRouter, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View, ActivityIndicator } from "react-native";
import { useEffect, useState } from "react";
import { useBriefing } from "../../../context/BriefingContext";

export default function RisqueScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { data, setRisques } = useBriefing(); // accès au contexte

  // 🔹 Récupérer les objectifs sélectionnés depuis params ou context
  const selectedObjectifs = params?.selected
    ? JSON.parse(params.selected as string)
    : data.objectifs || [];

  const [risques, setRisquesState] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("Objectifs sélectionnés:", selectedObjectifs);

    const fetchRisques = async () => {
      try {
        const results = await Promise.all(
          selectedObjectifs.map((obj: any) =>
            fetch(`http://192.168.88.241:5000/api/risques/par-objectif/${obj.id}`).then(res =>
              res.json()
            )
          )
        );

        // Fusionner les résultats et supprimer doublons
        const merged = results.flat();
        const uniqueRisques = Array.from(new Map(merged.map(r => [r.id, r])).values());
        setRisquesState(uniqueRisques);

        // 🔹 mettre à jour les risques dans le contexte si déjà sélectionnés
        const selectedIds = data.risques.map((r: any) => r.id);
        const preSelected = uniqueRisques.filter(r => selectedIds.includes(r.id));
        setRisques(preSelected);
      } catch (err) {
        console.error("Erreur fetch risques:", err);
      } finally {
        setLoading(false);
      }
    };

    if (selectedObjectifs.length > 0) fetchRisques();
    else setLoading(false);
  }, []);

  const toggleSelectRisque = (r: any) => {
    const isSelected = data.risques.find((o: any) => o.id === r.id);
    let newSelection;
    if (isSelected) {
      newSelection = data.risques.filter((o: any) => o.id !== r.id);
    } else {
      newSelection = [...data.risques, r];
    }
    setRisques(newSelection); // 🔹 stockage direct dans le context
  };

  const handleNext = () => {
    router.push("../pc/mesure"); // le contexte contient déjà les risques sélectionnés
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
      <Text style={styles.title}>Sélectionnez les risques :</Text>

      {risques.length === 0 ? (
        <Text style={styles.text}>Aucun risque disponible</Text>
      ) : (
        risques.map((r, i) => {
          const selected = data.risques.find((o: any) => o.id === r.id);
          return (
            <Pressable
              key={r.id || i}
              style={[styles.button, selected && styles.buttonSelected]}
              onPress={() => toggleSelectRisque(r)}
            >
              <Text style={[styles.buttonText, selected && styles.buttonTextSelected]}>
                {selected ? "✔ " : ""}{r.libelle}
              </Text>
            </Pressable>
          );
        })
      )}

      <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 20 }}>
        <Pressable
          style={styles.prevButton}
          onPress={() => router.push('/(tabs)/pc/objectif')}
        >
          <Text style={styles.nextButtonText}>Précédent</Text>
        </Pressable>

        <Pressable
          style={[styles.nextButton, data.risques.length === 0 && { opacity: 0.5 }]}
          onPress={handleNext}
          disabled={data.risques.length === 0}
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
  button: {
    backgroundColor: "#f0f0f0",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 12,
  },
  buttonSelected: { backgroundColor: "#FFA500" },
  buttonText: { fontSize: 18, color: "#111" },
  buttonTextSelected: { color: "#fff", fontWeight: "bold" },
  nextButton: {
    flex: 1,
    backgroundColor: "#FFA500",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    marginLeft: 10,
  },
  prevButton: {
    flex: 1,
    backgroundColor: "#888888",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    marginRight: 10,
  },
  nextButtonText: { fontSize: 18, color: "#fff", fontWeight: "bold" },
});