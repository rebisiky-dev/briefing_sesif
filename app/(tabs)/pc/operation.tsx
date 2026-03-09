import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { useEffect, useState } from "react";

export default function ObjectifScreen() {
  const router = useRouter();
  const [objectifs, setObjectifs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedObjectifs, setSelectedObjectifs] = useState<any[]>([]);

  const API_URL = "http://192.168.88.241:5000/api/objectifs"; 

  const fetchObjectifs = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setObjectifs(data);
    } catch (err) {
      console.error("Erreur chargement objectifs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchObjectifs();
  }, []);

  const toggleSelectObjectif = (obj: any) => {
    if (selectedObjectifs.find(o => o.id === obj.id)) {
      setSelectedObjectifs(selectedObjectifs.filter(o => o.id !== obj.id));
    } else {
      setSelectedObjectifs([...selectedObjectifs, obj]);
    }
  };

  const handleNext = () => {
    router.push({
      pathname: "../pc/risqueScreen",
      params: { selected: JSON.stringify(selectedObjectifs) },
    });
  };

  if (loading) {
    return (
      <ScrollView contentContainerStyle={styles.loader}>
        <Text style={{ color: "#fff", fontSize: 18 }}>Chargement...</Text>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 70 }}>
      <Text style={styles.title}>Sélectionnez un ou plusieurs objectifs :</Text>

      {objectifs.map((obj) => {
        const selected = selectedObjectifs.find(o => o.id === obj.id);
        return (
          <Pressable
            key={obj.id}
            style={[styles.button, selected && styles.buttonSelected]}
            onPress={() => toggleSelectObjectif(obj)}
          >
            <Text style={[styles.buttonText, selected && styles.buttonTextSelected]}>
              {selected ? "✔ " : ""}{obj.nom}
            </Text>
          </Pressable>
        );
      })}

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
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#0D47A1",
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0D47A1",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#fff",
  },

  button: {
    backgroundColor: "#f0f0f0",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 12,
  },

  buttonSelected: {
    backgroundColor: "#FFA500",
  },

  buttonText: {
    fontSize: 18,
    color: "#111",
  },

  buttonTextSelected: {
    color: "#fff",
    fontWeight: "bold",
  },

  nextButton: {
    marginTop: 20,
    backgroundColor: "#FFA500",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
  },

  nextButtonText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },
});