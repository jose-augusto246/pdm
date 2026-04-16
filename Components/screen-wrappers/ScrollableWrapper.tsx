import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from "react-native";
import React from "react";
import { StatusBar } from "expo-status-bar";
import {
  SafeAreaView,
  SafeAreaProvider,
  SafeAreaInsetsContext,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

type ScrollableWrapperProps = {
  children: React.ReactNode;
  onRefresh?: () => void;
  padding?: number;
  gap?: number;
};

export default function ScrollableWrapper({
  children,
  padding = 20,
  gap,
  onRefresh = () => {},
}: ScrollableWrapperProps) {
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefreshCall = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      onRefresh();
      setRefreshing(false);
    }, 2000);
  }, []);
  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={[
          styles.container,
          { padding: padding },
          gap !== undefined && { gap: gap },
        ]}
      >
        <ScrollView
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefreshCall} />
          }
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
