import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useBriefing } from "../../../context/BriefingContext";

export default function PhotosChantier() {
  const { data, addPhoto, removePhoto, setObservation } = useBriefing();
  const router = useRouter();
  const [obs, setObs] = useState(data.observation || "");

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      alert("Permission caméra refusée");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      quality: 0.8,
      base64: false,
    });
    if (!result.canceled) {
      addPhoto(result.assets[0].uri);
    }
  };

  const handleObservationChange = (text: string) => {
    setObs(text);
    setObservation(text);
  };

  return (
<ScrollView
  style={styles.container}
  contentContainerStyle={{ paddingBottom: 40 + 30 }} // 40 = ancien padding, 30 = espace pour le bottom menu
>
      <Text style={styles.title}>Photos du chantier</Text>
      <Text style={styles.subtitle}>
        Ajouter des photos des risques, anomalies ou situations dangereuses
      </Text>

      {/* Bouton prise photo */}
      <Pressable style={styles.button} onPress={takePhoto}>
        <Text style={styles.buttonText}>📷 PRENDRE UNE PHOTO</Text>
      </Pressable>

      {/* Galerie avec photos taille réelle */}
      {(data.photos || []).map((uri, index) => (
        <View key={index} style={styles.photoContainer}>
          <Image source={{ uri }} style={styles.photoFull} resizeMode="contain" />
          <Pressable style={styles.delete} onPress={() => removePhoto(uri)}>
            <Text style={styles.deleteText}>✕</Text>
          </Pressable>
        </View>
      ))}

      {/* Champ observation */}
      <Text style={styles.label}>Observation</Text>
      <TextInput
        style={styles.input}
        placeholder="Saisir vos observations..."
        placeholderTextColor="#ccc"
        value={obs}
        onChangeText={handleObservationChange}
        multiline
      />
<View style={styles.navigation}>
  <Pressable
    style={[styles.navButton, styles.prevButton]}
    onPress={() => router.push("/(tabs)/pc/mesure")}
  >
    <Text style={styles.navText}>Précédent</Text>
  </Pressable>

  <Pressable
    style={[styles.navButton, styles.nextButton]}
    onPress={() => router.push("../pc/recap")}
  >
    <Text style={styles.navText}>Suivant</Text>
  </Pressable>
</View>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#0D47A1",
  },
  navigation: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginTop: 20,
},

navButton: {
  flex: 1,
  paddingVertical: 15,
  borderRadius: 12,
  alignItems: "center",
},

prevButton: {
  backgroundColor: "#555",
  marginRight: 10,
},

nextButton: {
  backgroundColor: "#FFA500",
  marginLeft: 10,
},

navText: {
  fontSize: 18,
  color: "#fff",
  fontWeight: "bold",
},
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#fff",
  },
  subtitle: {
    fontSize: 14,
    color: "#fff",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#FFA500",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },
  photoContainer: {
    position: "relative",
    marginBottom: 20,
  },
  photoFull: {
    width: "100%",
    height: 300,
    borderRadius: 12,
    backgroundColor: "#000",
  },
  delete: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#00000088",
    borderRadius: 20,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  deleteText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  label: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    minHeight: 80,
    textAlignVertical: "top",
    marginBottom: 20,
    color: "#000",
  },
  recapButton: {
    marginTop: 10,
    backgroundColor: "#ffa500",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  recapButtonText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },
});