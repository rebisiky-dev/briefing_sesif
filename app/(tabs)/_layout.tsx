import { Tabs } from "expo-router";
import { Suspense } from "react";
import { ActivityIndicator, View } from "react-native";
import { BriefingProvider } from "../../context/BriefingContext"; // contexte global pour les écrans PC
import HeaderEmployee from "../../components/HeaderEmployee"; // composant affichant le nom + bouton déconnexion

// Composant fallback pour Suspense
function LoadingFallback() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" color="#0000ff" />
    </View>
  );
}

export default function TabsLayout() {
  return (
    <BriefingProvider>
      <Suspense fallback={<LoadingFallback />}>
        <Tabs
          screenOptions={{
            headerShown: true,
            tabBarStyle: { display: "none" }, // cache la tab bar
            headerStyle: { backgroundColor: "#0D47A1" },
            headerTintColor: "#fff",
            headerTitleStyle: { fontWeight: "bold" },
            // Affiche le composant employé à droite du header
            headerRight: () => <HeaderEmployee />,
          }}
        >
          {/* Index / accueil */}
          <Tabs.Screen name="index" options={{ headerShown: false }} />

          {/* Écrans PC */}
          <Tabs.Screen name="pc/objectif" options={{ title: "Choisir un objectif" }} />
          <Tabs.Screen name="pc/operation" options={{ title: "Opérations" }} />
          <Tabs.Screen name="pc/risque" options={{ title: "Risques identifiés" }} />
          <Tabs.Screen name="pc/mesure" options={{ title: "Mesures de prévention" }} />
          <Tabs.Screen name="pc/photo" options={{ title: "Photos du chantier" }} />
          <Tabs.Screen name="pc/recap" options={{ title: "Validation & Envoi" }} />

          {/* Écrans EPI */}
          <Tabs.Screen name="epi" options={{ headerShown: false }} />
          <Tabs.Screen name="epi_recap" options={{ headerShown: false }} />

          {/* Login */}
        </Tabs>
      </Suspense>
    </BriefingProvider>
  );
}