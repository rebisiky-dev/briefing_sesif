import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity } from 'react-native';
import SignatureScreen from 'react-native-signature-canvas';

export default function SignatureChef({
  visible,
  onOK,
  onCancel,
}: {
  visible: boolean;
  onOK: (signature: string) => void;
  onCancel: () => void;
}) {
  return (
    <Modal visible={visible} animationType="slide">
      <View style={{ flex: 1 }}>
        <SignatureScreen
          onOK={onOK}
          onEmpty={() => {}}
          descriptionText="Signature du chef d’équipe"
          clearText="Effacer"
          confirmText="Valider"
          webStyle={`
            .m-signature-pad--footer {display: none;}
          `}
        />

        <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
          <Text style={styles.cancelText}>Annuler</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  cancelBtn: {
    padding: 14,
    backgroundColor: '#C62828',
    alignItems: 'center',
  },
  cancelText: {
    color: '#FFF',
    fontWeight: '600',
  },
});