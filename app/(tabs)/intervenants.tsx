import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View
} from "react-native";
import SignatureScreen from "react-native-signature-canvas";
import { useBriefing } from "../../context/BriefingContext";

type YesNo = "OUI" | "NON" | null;

const Toggle = ({
  value,
  onChange,
  yesLabel = "OUI",
  noLabel = "NON",
}: {
  value: YesNo;
  onChange: (v: YesNo) => void;
  yesLabel?: string;
  noLabel?: string;
}) => (
  <View style={styles.toggleRow}>
    <Pressable
      style={[styles.btn, value === yesLabel && styles.btnYes]}
      onPress={() => onChange(yesLabel)}
    >
      <Text style={styles.btnText}>{yesLabel}</Text>
    </Pressable>

    <Pressable
      style={[styles.btn, value === noLabel && styles.btnNo]}
      onPress={() => onChange(noLabel)}
    >
      <Text style={styles.btnText}>{noLabel}</Text>
    </Pressable>
  </View>
);

export default function Intervenants() {
  const { data, update } = useBriefing();
  const router = useRouter();

  const [currentIndex, setCurrentIndex] = useState(0);

  // EPI pour l'intervenant courant
  const [epi, setEpi] = useState<Record<string, YesNo>>({
    tenue: null,
    casque: null,
    chaussures: null,
    lunettes: null,
    gants: null,
    auditive: null,
  });

  // Signature modal
  const [signature, setSignature] = useState<string | null>(null);
  const [showSig, setShowSig] = useState(false);

  const currentIntervenant = data.intervenants[currentIndex];

  const validEpi =
    Object.values(epi).every((v) => v === "OUI") && signature !== null;

  const nextIntervenant = () => {
    if (!validEpi) {
      Alert.alert(
        "Validation impossible",
        "Tous les EPI doivent être validés et signés pour continuer."
      );
      return;
    }

    // Enregistrer EPI + signature
    const updated = [...data.intervenants];
    // Ici on peut ajouter un objet par intervenant avec epi + signature
    updated[currentIndex] = {
      nom: currentIntervenant,
      epi: { ...epi },
      signature,
    } as any;

    update({ intervenants: updated });

    // Reset pour le suivant
    setEpi({
      tenue: null,
      casque: null,
      chaussures: null,
      lunettes: null,
      gants: null,
      auditive: null,
    });
    setSignature(null);

    if (currentIndex + 1 < data.intervenants.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      router.push("/pc/objectif"); // Tous validés → passer à l'écran suivant
    }
  };

  const Item = ({ label, keyName }: any) => (
    <>
      <Text style={styles.label}>{label}</Text>
      <Toggle value={epi[keyName]} onChange={(v) => setEpi({ ...epi, [keyName]: v })} />
    </>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👷 Intervenant {currentIndex + 1}</Text>
      <Text style={styles.subtitle}>{currentIntervenant}</Text>
<Text>Équipements de Protection Individuelle (EPI)</Text>
      {/* EPI */}
      <Item label="Tenue HV (Orange)" keyName="tenue" />
      <Item label="Casque" keyName="casque" />
      <Item label="Chaussures de sécurité" keyName="chaussures" />
      <Item label="Lunettes de protection" keyName="lunettes" />
      <Item label="Gants" keyName="gants" />
      <Item label="Protection auditive" keyName="auditive" />
      {/*Équipements spécifiques :*/}
      <Text>Équipements spécifiques :</Text>


      {/* Signature */}
      <Text style={{ marginTop: 12, fontWeight: "600" }}>🔐 Signature</Text>
      {signature ? (
        <>
          <Image source={{ uri: signature }} style={styles.sig} />
          <Pressable style={styles.reBtn} onPress={() => setShowSig(true)}>
            <Text style={{ color: "#FFF" }}>Refaire signature</Text>
          </Pressable>
        </>
      ) : (
        <Pressable style={styles.signBtn} onPress={() => setShowSig(true)}>
          <Text>✍️ Signer</Text>
        </Pressable>
      )}

      {/* Bouton suivant */}
      <Pressable
        style={[styles.nextBtn, { backgroundColor: validEpi ? "#2E7D32" : "#9E9E9E" }]}
        onPress={nextIntervenant}
      >
        <Text style={styles.nextText}>
          {currentIndex + 1 < data.intervenants.length
            ? "✔ Suivant"
            : "✔ Terminer"}
        </Text>
      </Pressable>

      {/* Modal signature */}
      <Modal visible={showSig} animationType="slide">
        <SignatureScreen
          onOK={(sig) => {
            setSignature(sig);
            setShowSig(false);
          }}
          onEmpty={() => {}}
          descriptionText="Signature de l'intervenant"
          clearText="Effacer"
          confirmText="Valider"
          webStyle={`.m-signature-pad--footer {display: none;}`}
        />

        <Pressable
          style={styles.cancelBtn}
          onPress={() => setShowSig(false)}
        >
          <Text style={{ color: "#FFF" }}>Annuler</Text>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0D47A1" },
  title: { fontSize: 22, fontWeight: "bold", color: "#FFF", marginBottom: 4 },
  subtitle: { fontSize: 16, color: "#E3F2FD", marginBottom: 16 },
  label: { color: "#FFF", marginTop: 10 },
  toggleRow: { flexDirection: "row", marginVertical: 6 },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    marginHorizontal: 4,
    alignItems: "center",
    backgroundColor: "#DDD",
  },
  btnYes: { backgroundColor: "#2E7D32" },
  btnNo: { backgroundColor: "#C62828" },
  btnText: { color: "#FFF", fontWeight: "600" },
  signBtn: {
    backgroundColor: "#EEE",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  reBtn: {
    backgroundColor: "#0D47A1",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 6,
  },
  sig: { width: "100%", height: 140, borderWidth: 1, borderColor: "#CCC", borderRadius: 8, marginTop: 6 },
  nextBtn: {
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },
  nextText: { color: "#FFF", fontWeight: "bold" },
  cancelBtn: {
    backgroundColor: "#C62828",
    padding: 14,
    alignItems: "center",
  },
});