import { COLORS } from "@/themes";
import { Tabs } from "expo-router";
import {ScanQrCode, ClipboardList, CloudCheck} from "lucide-react-native";

export default function RootLayout() {
  return (
  <Tabs screenOptions={{
    headerShown: false,
    tabBarStyle: {
            backgroundColor: COLORS.background,
            borderColor: COLORS.primary,
            borderTopWidth: 1,
        },
    tabBarActiveTintColor: COLORS.primary,
    tabBarInactiveTintColor: COLORS.secondary,
    }}>
    <Tabs.Screen name="index" 
    options={{
      tabBarLabel: "Scan",
      tabBarIcon: ({size, color}) => <ScanQrCode size={size} color={color} />
    }}/>
    <Tabs.Screen name="guides" options={{
      tabBarLabel: "Guides",
      tabBarIcon: ({size, color}) => <ClipboardList size={size} color={color} />
    }}/>
    <Tabs.Screen name="offline" options={{
      tabBarLabel: "Async",
      tabBarIcon: ({size, color}) => <CloudCheck size={size} color={color} />
    }}/>
    <Tabs.Screen name="update" options={{
      href: null
    }}/>
  </Tabs>
  );
}
