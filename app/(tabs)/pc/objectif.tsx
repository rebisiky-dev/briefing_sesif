import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, ActivityIndicator, View, RefreshControl } from "react-native";
import { useEffect, useState } from "react";
import { useBriefing } from "../../../context/BriefingContext"; // ✅ ajout

export default function ObjectifScreen() {
  const router = useRouter();
  const { data, setObjectifs } = useBriefing(); // ✅ context
  const [objectifs, setObjectifsState] = useState<any[]>([]); // liste chargée depuis API
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedObjectifs, setSelectedObjectifsState] = useState<any[]>(data.objectifs || []); // pré-rempli depuis context

  const API_URL = "http://192.168.88.241:5000/api/objectifs";

  const fetchObjectifs = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setObjectifsState(data);
    } catch (err) {
      console.error("Erreur chargement objectifs:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchObjectifs();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchObjectifs();
  };

  const toggleSelectObjectif = (obj: any) => {
    let newSelected: any[];
    if (selectedObjectifs.find(o => o.id === obj.id)) {
      newSelected = selectedObjectifs.filter(o => o.id !== obj.id);
    } else {
      newSelected = [...selectedObjectifs, obj];
    }
    setSelectedObjectifsState(newSelected);
    setObjectifs(newSelected); // ✅ mettre à jour le context immédiatement
  };

  const handleNext = () => {
    router.push("../pc/risque"); // plus besoin de passer params, context suffit
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  // 🔹 Regrouper par catégorie
  const grouped = objectifs.reduce((acc: any, obj: any) => {
    if (!acc[obj.categorie]) acc[obj.categorie] = [];
    acc[obj.categorie].push(obj);
    return acc;
  }, {});

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 70 }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <Text style={styles.title}>Sélectionnez un ou plusieurs objectifs :</Text>

      {Object.entries(grouped).map(([categorie, list]: any) => (
        <View key={categorie} style={styles.categoryContainer}>
          <Text style={styles.categoryTitle}>{categorie}</Text>

          {list.map((obj: any) => {
            const isSelected = selectedObjectifs.find(o => o.id === obj.id);
            return (
              <Pressable
                key={obj.id}
                style={[styles.button, isSelected && styles.buttonSelected]}
                onPress={() => toggleSelectObjectif(obj)}
              >
                <Text style={[styles.buttonText, isSelected && styles.buttonTextSelected]}>
                  {isSelected ? "✔ " : ""}{obj.nom}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ))}

      <Pressable
        style={[styles.nextButton, selectedObjectifs.length === 0 && { opacity: 0.5 }]}
        onPress={handleNext}
        disabled={selectedObjectifs.length === 0}
      >
        <Text style={styles.nextButtonText}>Suivant</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0D47A1" },
  loader: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0D47A1" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20, color: "#fff" },
  categoryContainer: { marginBottom: 20 },
  categoryTitle: { fontSize: 18, fontWeight: "bold", color: "#FFD600", marginBottom: 10 },
  button: { backgroundColor: "#f0f0f0", paddingVertical: 15, paddingHorizontal: 20, borderRadius: 12, marginBottom: 12 },
  buttonSelected: { backgroundColor: "#FFA500" },
  buttonText: { fontSize: 18, color: "#111" },
  buttonTextSelected: { color: "#fff", fontWeight: "bold" },
  nextButton: { marginTop: 20, backgroundColor: "#FFA500", paddingVertical: 15, paddingHorizontal: 20, borderRadius: 12, alignItems: "center" },
  nextButtonText: { fontSize: 18, color: "#fff", fontWeight: "bold" },
});