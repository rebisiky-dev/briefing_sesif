import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true, // header par défaut affiché
        tabBarStyle: { display: "none" }, // masque la tabBar
      }}
    >
      {/* Masque le header uniquement pour  */}
      <Tabs.Screen name="index" options={{ headerShown: false,}}/>

      <Tabs.Screen name="epi" options={{headerShown:false, }} />
      <Tabs.Screen name="epi_recap" options={{headerShown:false, }} />

      <Tabs.Screen name="login" options={{ headerShown: false }} />
      {/*}
      <Tabs.Screen name="collective" options={{ title: "Protection Collective" }} />
      <Tabs.Screen name="objectif" options={{ title: "Objectif" }} />
      <Tabs.Screen name="risques" options={{ title: "Risques identifiés" }} />
      <Tabs.Screen name="mesures" options={{ title: "🛡️ Mesures de protection" }} />
      <Tabs.Screen name="recap" options={{ title: "Validation & Envoi" }} />
      <Tabs.Screen name="envoi" options={{ title: "Choix d’envoi" }} />
      {*/}
    </Tabs>
  );
}
