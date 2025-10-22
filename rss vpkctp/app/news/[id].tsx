import React from "react";
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Share, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Image } from "expo-image";
import { Calendar, Share2 } from "lucide-react-native";
import Button from "@/components/Button";
import { useDataStore } from "@/store/dataStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";

export default function NewsDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { news } = useDataStore();
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  
  const newsItem = news.find((item) => item.id === id);
  
  if (!newsItem) {
    return (
      <View style={[styles.notFoundContainer, { backgroundColor: colors.background }]}>
        <Text style={[styles.notFoundText, { color: colors.text }]}>Новину не знайдено</Text>
        <Button 
          title={t('back')}
          onPress={() => router.back()} 
          variant="primary"
          style={{ marginTop: 16 }}
        />
      </View>
    );
  }

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${newsItem.title} - ${newsItem.date}\n\n${newsItem.excerpt}`,
        title: newsItem.title,
      });
    } catch (error) {
      Alert.alert("Помилка", "Не вдалося поділитися новиною");
    }
  };

  // Split content by double newlines for paragraphs
  const paragraphs = newsItem.content.split("\n\n");

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
      <Image
        source={{ uri: newsItem.imageUrl }}
        style={styles.image}
        contentFit="cover"
        transition={300}
      />
      
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>{newsItem.title}</Text>
        
        <View style={styles.metaContainer}>
          <View style={styles.dateContainer}>
            <Calendar size={16} color={colors.accent} />
            <Text style={[styles.date, { color: colors.accent }]}>{newsItem.date}</Text>
          </View>
          <Text style={[styles.author, { color: colors.accent }]}>{t('by')} {newsItem.author}</Text>
        </View>
        
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        
        {paragraphs.map((paragraph, index) => (
          <Text key={index} style={[styles.paragraph, { color: colors.text }]}>
            {paragraph}
          </Text>
        ))}
        
        <View style={styles.actionsContainer}>
          <Button
            title={t('moreNews')}
            onPress={() => router.push("/news")}
            variant="secondary"
            style={{ flex: 1 }}
          />
          
          <TouchableOpacity 
            style={[styles.shareButton, { backgroundColor: colors.secondary, borderColor: colors.border }]}
            onPress={handleShare}
          >
            <Share2 size={24} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  notFoundText: {
    fontSize: 18,
  },
  image: {
    width: "100%",
    height: 250,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
    lineHeight: 32,
  },
  metaContainer: {
    marginBottom: 16,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
  },
  author: {
    fontSize: 14,
    fontStyle: "italic",
  },
  divider: {
    height: 1,
    marginBottom: 24,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  actionsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 16,
    marginBottom: 24,
  },
  shareButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },
});