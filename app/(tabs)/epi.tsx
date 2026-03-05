import { View,TextInput ,Text, Pressable, StyleSheet, Image, ScrollView, Modal, ActivityIndicator } from "react-native";
import { useBriefing } from "../../context/BriefingContext";
import { useRef, useState } from "react";
import Signature from "react-native-signature-canvas";
import Logo from "../../assets/logo.png";
import { useRouter } from "expo-router";

const EPI_STANDARD = [
  { key: "tenueHV", label: "Tenue haute visibilité (orange)" },
  { key: "casque", label: "Casque" },
  { key: "chaussures", label: "Chaussures de sécurité" },
  { key: "lunettes", label: "Lunettes de protection" },
  { key: "gants", label: "Gants" },
  { key: "auditive", label: "Protection auditive" },
];

const EPI_SPECIFIQUE = [
  { key: "fsTunnel", label: "FS Tunnel" },
  { key: "lampe", label: "Lampe frontale" },
];

export default function EPI() {
  const [loading, setLoading] = useState(false);
  const { data, update } = useBriefing();
  const signatureRef = useRef(null);
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [tempSignature, setTempSignature] = useState<string | null>(null); // temporaire

  const epi = data.epi ?? {
    tenueHV: "",
    casque: "",
    chaussures: "",
    lunettes: "",
    gants: "",
    auditive: "",
    fsTunnel: "",
    lampe: "",
  };

  const setValue = (key: string, value: string) => {
    update({
      epi: {
        ...epi,
        [key]: value,
      },
    });
  };

  const handleSignature = (sig: string) => {
    setTempSignature(sig);
  };

  const validateSignature = async () => {
    if (!tempSignature) return;
    setLoading(true);
    try {
      // simuler délai ou API
      await new Promise((resolve) => setTimeout(resolve, 500));
      update({ signature: tempSignature });
      setModalVisible(false);
    } finally {
      setLoading(false);
    }
  };

  const renderButtons = (key: string, value: string) => (
    <View style={styles.actions}>
      {["oui", "non", "mauvais"].map((v) => (
        <Pressable
          key={v}
          onPress={() => setValue(key, v)}
          style={[styles.btn, value === v && styles[`btn_${v}`]]}
        >
          <Text style={styles.btnText}>
            {v === "oui" ? "OUI" : v === "non" ? "NON" : "Mauvais état"}
          </Text>
        </Pressable>
      ))}
    </View>
  );

  const renderSpecifique = (key: string, value: string) => (
    <View style={styles.actions}>
      {["charge", "mauvais"].map((v) => (
        <Pressable
          key={v}
          onPress={() => setValue(key, v)}
          style={[styles.btn, value === v && styles[`btn_${v}`]]}
        >
          <Text style={styles.btnText}>
            {v === "charge" ? "Chargé" : "Mauvais état"}
          </Text>
        </Pressable>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <Image source={Logo} style={styles.icon} resizeMode="contain" />

      <View style={styles.alertBox}>
        <Text style={styles.alertText}>
          CONTROLE EPI - Équipements de Protection Individuelle
        </Text>
      </View>

      <ScrollView
        style={styles.card}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.section}>ÉPI</Text>
        {EPI_STANDARD.map((item) => (
          <View key={item.key} style={styles.row}>
            <Text style={styles.label}>{item.label}</Text>
            {renderButtons(item.key, epi[item.key])}
          </View>
        ))}

        <Text style={styles.section}>Équipements spécifiques</Text>
        {EPI_SPECIFIQUE.map((item) => (
          <View key={item.key} style={styles.row}>
            <Text style={styles.label}>{item.label}</Text>
            {renderSpecifique(item.key, epi[item.key])}
          </View>
        ))}
        <Text style={styles.section}>Observation / Anomalie / Remarque</Text>
        <TextInput
        style={styles.observationInput}
        multiline
        placeholder="Ajouter une observation..."
        placeholderTextColor="#999"
        value={data.observation}
        onChangeText={(text) => update({ observation: text })}
        />

        <Text style={styles.section}>Signature de l'intervenant</Text>

        {data.signature ? (
          <Image
            source={{ uri: data.signature }}
            style={styles.signatureImage}
          />
        ) : (
          <Text style={{ textAlign: "center", marginVertical: 20 }}>
            Pas de signature
          </Text>
        )}

        <Pressable
          style={styles.sigBtn}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.sigBtnText}>
            {data.signature ? "Modifier / Signer" : "Signer"}
          </Text>
        </Pressable>
      </ScrollView>

    <Modal visible={modalVisible} animationType="slide">
    <View style={{ flex: 1, padding: 20, backgroundColor: "#FFF" }}>
        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
        Signer ici
        </Text>

        <Signature
        ref={signatureRef}
        onEnd={() => {
            signatureRef.current?.readSignature(); // lire la signature tracée
        }}
        onOK={(sig: string) => {
            setTempSignature(sig); // stocke automatiquement
        }}
        descriptionText=""
        clearText="Effacer"
        confirmText="Valider"
        webStyle={`
            .m-signature-pad {box-shadow:none;border:none;}
            .m-signature-pad--footer {display:flex; justify-content: space-around;}
        `}
        />

        <Pressable
        style={[styles.sigBtn, { marginTop: 10 }]}
        onPress={validateSignature}
        disabled={loading || !tempSignature}
        >
        {loading ? (
            <ActivityIndicator color="#FFF" />
        ) : (
            <Text style={styles.sigBtnText}>Valider la signature</Text>
        )}
        </Pressable>

        <Pressable
        style={[styles.sigBtn, { marginTop: 10, backgroundColor: "#D32F2F" }]}
        onPress={() => setModalVisible(false)}
        >
        <Text style={styles.sigBtnText}>Annuler</Text>
        </Pressable>
    </View>
    </Modal>

      <View style={styles.footer}>
        <Pressable
          style={styles.nextBtn}
          onPress={() => router.push("/epi_recap")}
        >
          <Text style={styles.nextText}>SUIVANT</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0D47A1", paddingTop: 30, paddingHorizontal: 16 },
  icon: { width: 120, height: 120, alignSelf: "center", marginBottom: 6 },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center", color: "#FFFFFF" },
  alertBox: { backgroundColor: "#FFFFFF", borderLeftWidth: 6, borderLeftColor: "#FB8C00", padding: 14, borderRadius: 12, marginBottom: 16 },
  alertText: { fontSize: 14, color: "#263238", textAlign: "center" },
  card: { backgroundColor: "#FFFFFF", borderRadius: 18, padding: 16 },
  section: { fontWeight: "700", marginTop: 20, marginBottom: 10 },
  row: { marginBottom: 16 },
  label: { marginBottom: 6, fontSize: 14 },
  actions: { flexDirection: "row", gap: 8 },
  btn: { flex: 1, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: "#000", backgroundColor: "#FFF", alignItems: "center" },
  btn_oui: { backgroundColor: "#2E7D32" },
  btn_non: { backgroundColor: "#D32F2F" },
  btn_mauvais: { backgroundColor: "#F5C400" },
  btn_charge: { backgroundColor: "#2E7D32" },
  btnText: { color: "#000", fontSize: 12, fontWeight: "600" },
  signatureImage: { width: "100%", height: 200, resizeMode: "contain", borderWidth: 1, borderColor: "#CCC", borderRadius: 10, marginVertical: 10 },
  sigBtn: { backgroundColor: "#2E7D32", padding: 12, borderRadius: 10, alignItems: "center", marginVertical: 10 },
  sigBtnText: { color: "#FFF", fontWeight: "bold", fontSize: 14 },
  footer: { paddingVertical: 16 },
  nextBtn: { backgroundColor: "#2E7D32", paddingVertical: 16, borderRadius: 12 },
  nextText: { color: "#FFF", fontSize: 16, fontWeight: "bold", textAlign: "center" },
  scrollContent: { paddingBottom: 40 },
  observationInput:{
  borderRadius:10,
  padding:12,
  minHeight:80,
  textAlignVertical:"top",
  marginTop:8,
},
});