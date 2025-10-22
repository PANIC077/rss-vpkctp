import React from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { useAppTheme } from "@/hooks/useAppTheme";

interface MemberCardProps {
  id: string;
  name: string;
  position: string;
  imageUrl: string;
  onPress?: (id: string) => void;
}

export default function MemberCard({
  id,
  name,
  position,
  imageUrl,
  onPress,
}: MemberCardProps) {
  const { colors } = useAppTheme();
  
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.card }]}
      onPress={onPress ? () => onPress(id) : undefined}
      activeOpacity={onPress ? 0.9 : 1}
      disabled={!onPress}
    >
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        contentFit="cover"
        transition={300}
      />
      <View style={styles.content}>
        <Text style={[styles.name, { color: colors.text }]}>{name}</Text>
        <Text style={[styles.position, { color: colors.accent }]}>{position}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    width: 160,
    marginRight: 16,
  },
  image: {
    width: "100%",
    height: 160,
    borderRadius: 12,
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  position: {
    fontSize: 14,
  },
});