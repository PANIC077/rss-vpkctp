import React from "react";
import { StyleSheet, View, Text, FlatList } from "react-native";
import { useRouter } from "expo-router";
import NewsCard from "@/components/NewsCard";
import { useDataStore } from "@/store/dataStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";

export default function NewsScreen() {
  const router = useRouter();
  const { news } = useDataStore();
  const { colors } = useAppTheme();
  const { t } = useTranslation();

  const handleNewsPress = (id: string) => {
    router.push(`/news/${id}`);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={news}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NewsCard
            id={item.id}
            title={item.title}
            date={item.date}
            excerpt={item.excerpt}
            imageUrl={item.imageUrl}
            onPress={handleNewsPress}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>{t('newsTitle')}</Text>
            <Text style={[styles.subtitle, { color: colors.accent }]}>
              {t('newsSubtitle')}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.text }]}>
              Немає новин для відображення
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 22,
  },
  emptyContainer: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
  },
});