import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { StatusBar } from "expo-status-bar";
import {
  SafeAreaView,
  SafeAreaProvider,
  SafeAreaInsetsContext,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

type FullScreenWrapperProps = {
  children: React.ReactNode;
  center?: boolean;
  padding?: number;
  gap?: number;
};

export default function FullScreenWrapper({
  children,
  center = false,
  padding = 20,
  gap,
}: FullScreenWrapperProps) {
  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={[
          styles.container,
          { padding: padding },
          center && styles.center,
          gap !== undefined && { gap: gap },
        ]}
      >
        {children}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
});
