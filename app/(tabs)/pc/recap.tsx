import React, { useRef, useState, useEffect } from "react";
import {
  Alert,
  BackHandler,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  Image
} from "react-native";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import Signature from "react-native-signature-canvas";
import { useBriefing } from "../../../context/BriefingContext"; // ✅ context

export default function RecapScreen() {
  const { data } = useBriefing(); // tout provient du context
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [tempSignature, setTempSignature] = useState<string | null>(null);
  const signatureRef = useRef<any>(null);

  // spinner au début
  useEffect(() => setLoading(false), []);

  const handleSignature = (signature: string) => setTempSignature(signature);
  const validateSignature = () => {
    if (!tempSignature) {
      Alert.alert("Veuillez signer avant de valider");
      return;
    }
    setModalVisible(false);
  };

  const generatePDF = async () => {
    if (!tempSignature) {
      Alert.alert(
        "Signature chef manquante",
        "Le chef doit signer avant de générer le PDF."
      );
      return;
    }

    try {
      // convertir photos en base64
      const photosBase64 = await Promise.all(
        (data.photos || []).map(async (uri) => {
          const response = await fetch(uri);
          const blob = await response.blob();
          return new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.readAsDataURL(blob);
          });
        })
      );

      // HTML photos
      const photosHtml = photosBase64
        .map(
          (uri) =>
            `<td style="width:33%; padding:6px; text-align:center;">
              <img src="${uri}" style="width:100%; max-height:120px; object-fit:cover; border:1px solid #999; border-radius:4px;"/>
            </td>`
        )
        .join("");

      // HTML complet
      const html = `
<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"/>
<style>
body{font-family:Arial; font-size:12px; color:#000;}
table{width:100%; border-collapse:collapse; margin-bottom:12px;}
th,td{border:1px solid #1E4FA1; padding:6px;}
th{background:#E8F0FF;}
.title{font-size:22px; font-weight:bold; text-align:center; color:#1E4FA1;}
.section-title{background:#1E4FA1; color:#fff; font-weight:bold;}
.signature{width:220px; height:100px;}
</style></head>
<body>

<table><tr><th class="section-title">OBJECTIFS</th></tr>
<tr><td><ul>${(data.objectifs || []).map((o) => `<li>${o.objectif}</li>`).join("")}</ul></td></tr></table>

<table><tr><th class="section-title">RISQUES</th></tr>
<tr><td><ul>${(data.risques || []).map((r) => `<li>${r}</li>`).join("")}</ul></td></tr></table>

<table><tr><th class="section-title">MESURES</th></tr>
<tr><td><ul>${(data.mesures || []).map((m) => `<li>${m}</li>`).join("")}</ul></td></tr></table>

<table><tr><th class="section-title">OBSERVATION</th></tr>
<tr><td>${data.observation || ""}</td></tr></table>

<table><tr><th class="section-title">PHOTOS DU SITE</th></tr>
<tr>${photosHtml || "<td>Aucune photo</td>"}</tr></table>

<table><tr><th class="section-title">SIGNATURE CHEF</th></tr>
<tr><td style="text-align:center">${tempSignature ? `<img src="${tempSignature}" class="signature"/>` : "Non signée"}</td></tr></table>

</body>
</html>
      `;

      const { uri } = await Print.printToFileAsync({ html });
      await Sharing.shareAsync(uri);
      BackHandler.exitApp();
    } catch (e) {
      console.log(e);
      Alert.alert("Erreur PDF", "Impossible de générer le fichier.");
    }
  };

  if (loading)
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0D47A1" }}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );

  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: "#0D47A1" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", color: "#fff", marginBottom: 20 }}>Récapitulatif Briefing</Text>

      <Text style={{ fontSize: 18, fontWeight: "bold", color: "#fff", marginTop: 20 }}>Objectifs</Text>
      {(data.objectifs || []).map((o, i) => <Text key={i} style={{ color: "#fff", marginTop: 5 }}>• {o.objectif}</Text>)}

      <Text style={{ fontSize: 18, fontWeight: "bold", color: "#fff", marginTop: 20 }}>Risques</Text>
      {(data.risques || []).map((r, i) => <Text key={i} style={{ color: "#fff", marginTop: 5 }}>• {r}</Text>)}

      <Text style={{ fontSize: 18, fontWeight: "bold", color: "#fff", marginTop: 20 }}>Mesures</Text>
      {(data.mesures || []).map((m, i) => <Text key={i} style={{ color: "#fff", marginTop: 5 }}>• {m}</Text>)}

      <Text style={{ fontSize: 18, fontWeight: "bold", color: "#fff", marginTop: 20 }}>Observation</Text>
      <Text style={{ color: "#fff", marginTop: 5 }}>{data.observation || "Aucune observation"}</Text>

      <Text style={{ fontSize: 18, fontWeight: "bold", color: "#fff", marginTop: 20 }}>Photos</Text>
      <ScrollView horizontal style={{ marginTop: 10 }}>
        {(data.photos || []).map((uri, i) => <Image key={i} source={{ uri }} style={{ width: 100, height: 80, borderWidth: 1, borderColor: "#ccc", borderRadius: 4, marginRight: 6 }} />)}
      </ScrollView>

      <Text style={{ fontSize: 18, fontWeight: "bold", color: "#fff", marginTop: 20 }}>Signature Chef</Text>
      <Pressable style={{ backgroundColor: "#FFA500", padding: 15, borderRadius: 10, alignItems: "center", marginTop: 10 }} onPress={() => setModalVisible(true)}>
        <Text style={{ color: "#fff", fontWeight: "bold" }}>{tempSignature ? "Modifier la signature" : "Signer"}</Text>
      </Pressable>

      <Pressable style={{ backgroundColor: "#FFA500", padding: 15, borderRadius: 10, alignItems: "center", marginTop: 10 }} onPress={generatePDF}>
        <Text style={{ color: "#fff", fontWeight: "bold" }}>GÉNÉRER PDF</Text>
      </Pressable>

      <Modal visible={modalVisible}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 20 }}>
          <Signature
            ref={signatureRef}
            onOK={handleSignature}
            onEmpty={() => Alert.alert("Veuillez signer")}
            descriptionText="Signature Chef"
            clearText="Effacer"
            confirmText="Valider"
          />
          <Pressable style={{ backgroundColor: "#FFA500", padding: 15, borderRadius: 10, alignItems: "center", marginTop: 10 }} onPress={validateSignature}>
            <Text style={{ color: "#fff", fontWeight: "bold" }}>VALIDER</Text>
          </Pressable>
          <Pressable style={{ backgroundColor: "#E53935", padding: 15, alignItems: "center", marginTop: 10 }} onPress={() => setModalVisible(false)}>
            <Text style={{ color: "#fff", fontWeight: "bold" }}>FERMER</Text>
          </Pressable>
        </ScrollView>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:20, backgroundColor:"#0D47A1" },
  title:{ fontSize:24, fontWeight:"bold", color:"#fff", marginBottom:20 },
  section:{ fontSize:18, fontWeight:"bold", color:"#fff", marginTop:20 },
  text:{ color:"#fff", marginTop:5 },
  signature:{ width:220, height:120, backgroundColor:"#fff", marginTop:10 },
  button:{ backgroundColor:"#FFA500", padding:15, borderRadius:10, alignItems:"center", marginTop:10 },
  pdf:{ backgroundColor:"#FFA500", padding:15, borderRadius:10, alignItems:"center", marginTop:15 },
  buttonText:{ color:"#fff", fontWeight:"bold" },
  close:{ backgroundColor:"#E53935", padding:15, alignItems:"center" },
  gallery:{ flexDirection:"row", flexWrap:"wrap", marginTop:10, gap:6 },
  photo:{ width:100, height:80, borderWidth:1, borderColor:"#ccc", borderRadius:4 },
});