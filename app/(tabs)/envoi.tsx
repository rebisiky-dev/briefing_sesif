import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
  Image,
  TextInput,
} from "react-native";
import { useBriefing } from "../../context/BriefingContext";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import * as ImagePicker from "expo-image-picker";
import * as MailComposer from "expo-mail-composer";

// Remplace par ton logo local
import Logo from "../../assets/logo.png";

export default function Envoi() {
  const { data } = useBriefing();
  const [pdfUri, setPdfUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);
  const [emailClient, setEmailClient] = useState(
    data.emailClient ? data.emailClient.join(", ") : ""
  );

// ================= PDF HTML =================
const buildHtml = () => {
  const photosHtml = photos
    .map(
      (uri) =>
        `<td style="width:33%;padding:5px">
           <img src="${uri}" style="width:100%;height:auto;border:1px solid #999"/>
         </td>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8"/>
<style>
body {
  font-family: Arial, sans-serif;
  font-size: 12px;
  color: #000;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 12px;
}
th, td {
  border: 1px solid #000;
  padding: 6px;
  vertical-align: top;
}
th {
  background: #f0f0f0;
  text-align: left;
}
.title {
  font-size: 20px;
  font-weight: bold;
  text-align: center;
  color: #000;
}
.section-title {
  background: #000;
  color: #fff;
  font-weight: bold;
  text-align: left;
  padding: 4px;
}
.logo {
  width: 90px;
}
.box {
  min-height: 60px;
  border-bottom: 1px solid #999;
}
.blank-line {
  border-bottom: 1px solid #999;
  height: 20px;
}
.intervenant-cell {
  width: 50%;
  border: none;
  padding: 6px;
}
</style>
</head>
<body>

<!-- Logo et titre -->
<table>
<tr>
  <td style="width:20%;text-align:center">
    <img src="../../assets/logo.png" class="logo"/>
  </td>
  <td style="width:80%" class="title">BRIEFING</td>
</tr>
</table>

<!-- Informations générales -->
<table>
<tr>
  <th>DATE</th><td>${data.date || "________________"}</td>
  <th>PROJET / CLIENT</th><td>${data.projet || "________________"}</td>
</tr>
<tr>
  <th>LIEU</th><td>${data.lieu || "________________"}</td>
  <th>SITE</th><td>${data.site || "________________"}</td>
</tr>
<tr>
  <th>JOUR / NUIT</th><td colspan="3">${data.jourNuit || "________________"}</td>
</tr>
</table>

<!-- Intervenants sur 2 colonnes -->
<table>
<tr><th colspan="2" class="section-title">INTERVENANTS</th></tr>
${Array.from({ length: 6 }).map(() => `
<tr>
  <td class="intervenant-cell">___________________________________</td>
  <td class="intervenant-cell">___________________________________</td>
</tr>
`).join("")}
</table>

<!-- Objectif -->
<table>
<tr><th class="section-title">OBJECTIF DE LA JOURNÉE / NUIT</th></tr>
${Array.from({ length: 8 }).map(() => `
<tr><td class="box">&nbsp;</td></tr>
`).join("")}
</table>

<!-- Risques -->
<table>
<tr><th class="section-title">RISQUES</th></tr>
${Array.from({ length: 7 }).map(() => `
<tr><td class="box">&nbsp;</td></tr>
`).join("")}
</table>

<!-- Mesures de protection -->
<table>
<tr><th class="section-title">MESURE DE PROTECTION À METTRE EN PLACE</th></tr>
${Array.from({ length: 7 }).map(() => `
<tr><td class="box">&nbsp;</td></tr>
`).join("")}
</table>

<!-- Photos -->
<table>
<tr><th class="section-title">PHOTOS DU SITE</th></tr>
<tr>${photosHtml || "<td>Aucune photo</td>"}</tr>
</table>

</body>
</html>
`;
};
  // ================= PDF =================
  const generatePdf = async () => {
    setLoading(true);
    try {
      const { uri } = await Print.printToFileAsync({ html: buildHtml() });
      setPdfUri(uri);
    } catch {
      Alert.alert("Erreur", "Impossible de générer le PDF");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    generatePdf();
  }, [photos]);

  // ================= SHARE =================
  const handleWhatsappShare = async () => {
    if (!pdfUri) return;
    if (!(await Sharing.isAvailableAsync())) {
      Alert.alert("Erreur", "Partage non disponible");
      return;
    }
    await Sharing.shareAsync(pdfUri, { mimeType: "application/pdf", dialogTitle: "Partager le briefing HSE" });
  };

  const handleEmailShare = async () => {
    if (!pdfUri) return;

    const recipients = emailClient
      .split(",")
      .map(e => e.trim())
      .filter(e => e.length > 0);

    if (recipients.length === 0) {
      Alert.alert("Erreur", "Veuillez saisir au moins un email valide");
      return;
    }

    await MailComposer.composeAsync({
      subject: "Briefing sécurité quotidien",
      body: "Veuillez trouver ci-joint le briefing sécurité.",
      recipients,
      attachments: [pdfUri],
    });
  };

  // ================= PHOTOS =================
  const pickImage = async () => {
    if (photos.length >= 5) {
      Alert.alert("Limite atteinte", "Maximum 5 photos autorisées");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });
    if (!result.canceled && result.assets[0].uri) {
      setPhotos([...photos, result.assets[0].uri]);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.section}>📸 PHOTOS DU SITE</Text>
        <Pressable style={styles.photoButton} onPress={pickImage}>
          <Text style={styles.buttonText}>📷 Prendre une photo</Text>
        </Pressable>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {photos.length > 0 ? (
            photos.map((uri, k) => (
              <Image key={k} source={{ uri }} style={styles.photo} />
            ))
          ) : (
            <Text>Aucune photo</Text>
          )}
        </ScrollView>
      </View>

      <View style={styles.box}>
        <Text style={styles.section}>📧 EMAILS CLIENTS</Text>
        <TextInput
          style={styles.input}
          placeholder="client1@email.com, client2@email.com"
          keyboardType="email-address"
          value={emailClient}
          onChangeText={setEmailClient}
        />
      </View>

      <Pressable style={styles.whatsapp} onPress={handleWhatsappShare}>
        <Text style={styles.buttonText}>💬 Partager sur WhatsApp</Text>
      </Pressable>

      <Pressable style={styles.email} onPress={handleEmailShare}>
        <Text style={styles.buttonText}>📧 Envoyer par Email</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0D47A1" },
  logo: { width: 90, height: 90, alignSelf: "center", marginBottom: 6 },
  header: { fontSize: 26, fontWeight: "bold", color: "#0D47A1", textAlign: "center", marginBottom: 20 },
  box: { backgroundColor: "#fff", padding: 16, borderRadius: 12, marginVertical: 12 },
  section: { fontWeight: "bold", marginBottom: 6, color: "#0D47A1", fontSize: 16 },
  input: { borderWidth: 1, borderColor: "#CBD5E1", borderRadius: 10, padding: 12, marginTop: 8, backgroundColor: "#F8FAFC" },
  whatsapp: { backgroundColor: "#25D366", padding: 16, borderRadius: 12, marginTop: 12 },
  email: { backgroundColor: "#1D4ED8", padding: 16, borderRadius: 12, marginTop: 12 },
  photoButton: { backgroundColor: "#F59E0B", padding: 14, borderRadius: 12, marginVertical: 12 },
  photo: { width: 100, height: 100, marginRight: 8, borderRadius: 8, borderWidth: 1, borderColor: "#999" },
  buttonText: { color: "#fff", fontWeight: "bold", textAlign: "center", fontSize: 16 },
});
