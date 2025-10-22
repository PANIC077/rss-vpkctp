import React from "react";
import { Stack } from "expo-router";
import { useAppTheme } from "@/hooks/useAppTheme";

export default function AdminLayout() {
  const { colors } = useAppTheme();
  
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.primary,
        headerTitleStyle: {
          fontWeight: "600",
          color: colors.text,
        },
        contentStyle: {
          backgroundColor: colors.background,
        },
      }}
    />
  );
}