import React from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Calendar, Clock, MapPin } from "lucide-react-native";
import { useAppTheme } from "@/hooks/useAppTheme";

interface EventCardProps {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  imageUrl: string;
  onPress: (id: string) => void;
}

export default function EventCard({
  id,
  title,
  date,
  time,
  location,
  imageUrl,
  onPress,
}: EventCardProps) {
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
        
        <View style={styles.detailsContainer}>
          <View style={styles.detailRow}>
            <Calendar size={16} color={colors.accent} />
            <Text style={[styles.detailText, { color: colors.accent }]}>{date}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Clock size={16} color={colors.accent} />
            <Text style={[styles.detailText, { color: colors.accent }]}>{time}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <MapPin size={16} color={colors.accent} />
            <Text style={[styles.detailText, { color: colors.accent }]} numberOfLines={1}>{location}</Text>
          </View>
        </View>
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
    marginBottom: 12,
  },
  detailsContainer: {
    gap: 8,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  detailText: {
    fontSize: 14,
    flex: 1,
  },
});