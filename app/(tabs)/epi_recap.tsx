import React from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  Image,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { useBriefing } from "../../context/BriefingContext";
import Logo from "../../assets/logo.png";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";

export default function RecapEPI() {
  const { data } = useBriefing();
  const router = useRouter();

  const epi = data.epi;
  const signature = data.signature;

  const ok =
    epi.tenueHV &&
    epi.casque &&
    epi.chaussures &&
    epi.lunettes &&
    epi.gants &&
    epi.auditive &&
    signature;

  const mapStandard = (v) => {
    if (v === "oui") return "OUI";
    if (v === "non") return "NON";
    if (v === "mauvais") return "MAUVAIS ÉTAT";
    return "____________";
  };

  const mapSpecifique = (v) => {
    if (v === "charge") return "CHARGÉ";
    if (v === "mauvais") return "MAUVAIS ÉTAT";
    return "____________";
  };

  const generatePDF = async () => {
    try {
      const logoUri = Image.resolveAssetSource(Logo).uri;
      
      const html = `
        <html>
        <head>
          <meta charset="utf-8" />
          <style>
            body{font-family: Arial; padding:30px; color:#333;}
            .header{display:flex; align-items:center; border-bottom:3px solid #0D47A1; padding-bottom:10px; margin-bottom:20px;}
            .logo{height:60px; margin-right:20px;}
            .title{font-size:22px; font-weight:bold; color:#0D47A1;}
            .subtitle{font-size:12px; color:#555;}
            .section{margin-top:25px; font-size:16px; font-weight:bold; color:#0D47A1; border-bottom:1px solid #ccc; padding-bottom:5px;}
            table{width:100%; border-collapse:collapse; margin-top:10px;}
            th,td{border:1px solid #ddd; padding:10px; text-align:left;}
            th{background:#0D47A1; color:white;}
            .signature{margin-top:40px;}
            .signature img{border:1px solid #ccc; padding:5px;}
            .footer{margin-top:50px; font-size:11px; text-align:center; color:#777; border-top:1px solid #ccc; padding-top:10px;}
            .signature{
            margin-top:40px;
            }
            .signature-img{
            width:180px;
            height:80px;
            object-fit:contain;
            border:1px solid #ccc;
            padding:4px;
            }
            .observation{
            border:1px solid #ccc;
            padding:10px;
            min-height:60px;
            margin-top:8px;
            }
            </style>
        </head>
        <body>
          <div class="header">
            <img src="${logoUri}" class="logo"/>
            <div>
              <div class="title">CONTRÔLE EPI</div>
              <div class="subtitle">Équipements de Protection Individuelle</div>
            </div>
          </div>

          <p><b>Date :</b> ${data.date}</p>

          <div class="section">EPI Standard</div>
          <table>
            <tr><th>Équipement</th><th>État</th></tr>
            <tr><td>Tenue haute visibilité</td><td>${mapStandard(epi.tenueHV)}</td></tr>
            <tr><td>Casque</td><td>${mapStandard(epi.casque)}</td></tr>
            <tr><td>Chaussures de sécurité</td><td>${mapStandard(epi.chaussures)}</td></tr>
            <tr><td>Lunettes de protection</td><td>${mapStandard(epi.lunettes)}</td></tr>
            <tr><td>Gants</td><td>${mapStandard(epi.gants)}</td></tr>
            <tr><td>Protection auditive</td><td>${mapStandard(epi.auditive)}</td></tr>
          </table>

          <div class="section">EPI Spécifiques</div>
          <table>
            <tr><th>Équipement</th><th>État</th></tr>
            <tr><td>FS Tunnel</td><td>${mapSpecifique(epi.fsTunnel)}</td></tr>
            <tr><td>Lampe frontale</td><td>${mapSpecifique(epi.lampe)}</td></tr>
          </table>
<div class="section">Observation / Anomalie / Remarque</div>

<p class="observation">
${data.observation || "Aucune"}
</p>

<div class="signature">
  <div class="section">Signature de l’intervenant</div>

  ${
    signature
      ? `<img src="${
          signature.startsWith("data:image")
            ? signature
            : `data:image/png;base64,${signature}`
        }" class="signature-img"/>`
      : `<p>_______________________</p>`
  }

</div>
          <div class="footer">
            Document généré automatiquement – Application Briefing HSE<br/>
            © SESIF – Sécurité des interventions ferroviaires
          </div>
        </body>
        </html>
      `;

      const { uri } = await Print.printToFileAsync({ html });
      await Sharing.shareAsync(uri);
    } catch (error) {
      console.log(error);
      Alert.alert("Erreur PDF", "Impossible de générer le fichier.");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={Logo} style={styles.icon} resizeMode="contain" />
      <Text style={styles.header}>CONTRÔLE EPI</Text>

      {/* DATE */}
      <View style={styles.row}>
        <Text style={styles.label}>DATE :</Text>
        <Text style={styles.value}>{data.date}</Text>
      </View>

      {/* EPI Standard */}
      <Text style={styles.sectionTitle}>Équipements de Protection Individuelle</Text>
      {["tenueHV","casque","chaussures","lunettes","gants","auditive"].map((key) => (
        <View style={styles.line} key={key}>
          <Text style={styles.lineValue}>{key === "tenueHV" ? "Tenue haute visibilité" : key.charAt(0).toUpperCase() + key.slice(1)}</Text>
          <Text style={styles.lineValue}>{mapStandard(epi[key])}</Text>
        </View>
      ))}

      {/* EPI Spécifiques */}
      <Text style={styles.sectionTitle}>Équipements spécifiques</Text>
      {["fsTunnel","lampe"].map((key) => (
        <View style={styles.line} key={key}>
          <Text style={styles.lineValue}>{key === "fsTunnel" ? "FS Tunnel" : "Lampe frontale"}</Text>
          <Text style={styles.lineValue}>{mapSpecifique(epi[key])}</Text>
        </View>
      ))}
{/* Observation */}
<Text style={styles.sectionTitle}>Observation / Anomalie / Remarque</Text>

<Text style={styles.observationText}>
  {data?.observation ? data.observation : "Aucune observation"}
</Text>

      {/* Signature */}
      <Text style={styles.sectionTitle}>Signature de l’intervenant</Text>
      <View style={styles.signatureBox}>
        {signature ? (
          <Image
            source={{
              uri: signature.startsWith("data:image")
                ? signature
                : `data:image/png;base64,${signature}`,
            }}
            style={styles.signature}
            resizeMode="contain"
          />
        ) : (
          <Text style={styles.signaturePlaceholder}>_______________________</Text>
        )}
      </View>

      {/* Bouton PDF */}
      <Pressable style={styles.pdfBtn} onPress={generatePDF} disabled={!ok}>
        <Text style={styles.pdfText}>GÉNÉRER ET PARTAGER PDF</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:20, backgroundColor:"#0D47A1" },
  icon:{ width:80, height:80, alignSelf:"center", marginBottom:6 },
  header:{ fontSize:26, fontWeight:"bold", color:"#E3F2FD", textAlign:"center", marginBottom:20 },
  row:{ flexDirection:"row", flexWrap:"wrap", marginBottom:12 },
  label:{ fontWeight:"600", color:"#E3F2FD", marginRight:6, width:100 },
  value:{ color:"#FFF", flex:1, marginRight:12, textDecorationLine:"underline" },
  sectionTitle:{ fontSize:16, fontWeight:"bold", color:"#FFF3E0", marginTop:16, marginBottom:6 },
  line:{ flexDirection:"row", justifyContent:"space-between", marginBottom:6 },
  lineValue:{ color:"#FFF", width:"48%", textDecorationLine:"underline" },
  pdfBtn:{ marginTop:20, backgroundColor:"#FB8C00", padding:16, borderRadius:12, alignItems:"center" },
  pdfText:{ color:"#FFF", fontWeight:"bold", fontSize:16, textAlign:"center" },
  signatureBox:{ height:120, backgroundColor:"#FFF", borderRadius:10, justifyContent:"center", alignItems:"center", marginTop:10, padding:5 },
  signature:{ width:200, height:100 },
  signaturePlaceholder:{ color:"#999", fontSize:14 },
  observationText: {
  marginBottom: 20,
  fontSize: 14,
  color: "#333",
}
});