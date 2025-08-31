import { Stack } from "expo-router";
import { SafeAreaView } from 'react-native-safe-area-context';
import {COLORS} from '../themes';
import { StatusBar } from "react-native";

export default function RootLayout() {
  return (
    <>
      <StatusBar barStyle="default" backgroundColor={COLORS.background} />
      <SafeAreaView 
        style={{
          flex: 1,
          backgroundColor: COLORS.background
        }}
      >
        <Stack screenOptions={{ headerShown: false }} />
      </SafeAreaView>
    </>
  );
}
