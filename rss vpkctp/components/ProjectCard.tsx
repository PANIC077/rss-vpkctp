import React from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Calendar, CheckCircle, Clock, AlertCircle } from "lucide-react-native";
import { useAppTheme } from "@/hooks/useAppTheme";

interface ProjectCardProps {
  id: string;
  title: string;
  date: string;
  status: 'completed' | 'in-progress' | 'planned';
  imageUrl: string;
  onPress: (id: string) => void;
}

export default function ProjectCard({
  id,
  title,
  date,
  status,
  imageUrl,
  onPress,
}: ProjectCardProps) {
  const { colors } = useAppTheme();
  
  const getStatusIcon = () => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={16} color={colors.success} />;
      case 'in-progress':
        return <Clock size={16} color={colors.primary} />;
      case 'planned':
        return <AlertCircle size={16} color={colors.accent} />;
      default:
        return null;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'completed':
        return "Завершено";
      case 'in-progress':
        return "В процесі";
      case 'planned':
        return "Заплановано";
      default:
        return "";
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'completed':
        return colors.success;
      case 'in-progress':
        return colors.primary;
      case 'planned':
        return colors.accent;
      default:
        return colors.text;
    }
  };
  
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
        
        <View style={styles.metaContainer}>
          <View style={styles.metaRow}>
            <Calendar size={16} color={colors.accent} />
            <Text style={[styles.metaText, { color: colors.accent }]}>{date}</Text>
          </View>
          
          <View style={styles.metaRow}>
            {getStatusIcon()}
            <Text style={[styles.metaText, { color: getStatusColor() }]}>
              {getStatusText()}
            </Text>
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
  metaContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metaText: {
    fontSize: 14,
  },
});