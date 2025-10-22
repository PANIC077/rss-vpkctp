import React from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Calendar } from "lucide-react-native";
import { useAppTheme } from "@/hooks/useAppTheme";

interface NewsCardProps {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  imageUrl: string;
  onPress: (id: string) => void;
}

export default function NewsCard({
  id,
  title,
  date,
  excerpt,
  imageUrl,
  onPress,
}: NewsCardProps) {
  const { colors } = useAppTheme();
  
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.card }]}
      onPress={() => onPress(id)}
      activeOpacity={0.9}
    >
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        contentFit="cover"
        transition={300}
      />
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>{title}</Text>
        
        <View style={styles.dateContainer}>
          <Calendar size={14} color={colors.accent} />
          <Text style={[styles.date, { color: colors.accent }]}>{date}</Text>
        </View>
        
        <Text style={[styles.excerpt, { color: colors.text }]} numberOfLines={3}>{excerpt}</Text>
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
    marginBottom: 16,
  },
  image: {
    width: "100%",
    height: 160,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  date: {
    fontSize: 14,
  },
  excerpt: {
    fontSize: 14,
    lineHeight: 20,
  },
});