import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Pressable, Alert, ScrollView, Dimensions } from "react-native";
import * as SecureStore from "expo-secure-store";
import { useRouter } from "expo-router";
import Svg, { Path } from "react-native-svg"; // SVG pour le bouton

export default function HeaderEmployee() {
  const [employee, setEmployee] = useState<{ nom?: string; prenom?: string } | null>(null);
  const router = useRouter();
  const screenWidth = Dimensions.get("window").width;

  useEffect(() => {
    const loadEmployee = async () => {
      const storedUser = await SecureStore.getItemAsync("current_employee");
      if (storedUser) setEmployee(JSON.parse(storedUser));
    };
    loadEmployee();
  }, []);

  const handleLogout = async () => {
    Alert.alert(
      "Déconnexion",
      "Voulez-vous vraiment vous déconnecter ?",
      [
        { text: "Annuler", style: "cancel" },
        { 
          text: "Oui", 
          style: "destructive", 
          onPress: async () => {
            await SecureStore.deleteItemAsync("jwt_token");
            await SecureStore.deleteItemAsync("current_employee");
            router.replace("/"); 
          } 
        },
      ]
    );
  };

  if (!employee) return null;

  return (
    <View style={styles.container}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={{ maxWidth: screenWidth - 60 }} // laisse de la place pour le bouton SVG
      >
        <Text style={styles.text}>
         Salut  {employee.prenom} {employee.nom} !
        </Text>
      </ScrollView>

      <Pressable style={styles.iconButton} onPress={handleLogout}>
        <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
          <Path 
            d="M16 17l5-5-5-5M21 12H9M9 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4" 
            stroke="#fff" 
            strokeWidth={2} 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
        </Svg>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: "#0D47A1",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  iconButton: {
    padding: 8,
    borderRadius: 10,
  },
});