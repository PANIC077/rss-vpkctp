import React, { useState, useEffect } from "react";
import { 
  StyleSheet, 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  Alert,
  Modal,
  TextInput,
  ScrollView
} from "react-native";
import { useRouter } from "expo-router";
import { Edit2, Trash2, Plus, X } from "lucide-react-native";
import Button from "@/components/Button";
import { NewsItem } from "@/mocks/news";
import { useDataStore } from "@/store/dataStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";
import { useAuthStore } from "@/store/authStore";

export default function AdminNewsScreen() {
  const { news, addNews, updateNews, deleteNews } = useDataStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentNews, setCurrentNews] = useState<NewsItem | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [newsToDelete, setNewsToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();
  const { colors } = useAppTheme();
  const { t } = useTranslation();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/admin/login");
    }
  }, [isAuthenticated]);

  const handleAddNews = () => {
    setCurrentNews({
      id: String(Date.now()),
      title: "",
      date: "",
      excerpt: "",
      content: "",
      imageUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop",
      author: "",
    });
    setIsEditing(false);
    setModalVisible(true);
  };

  const handleEditNews = (newsItem: NewsItem) => {
    setCurrentNews(newsItem);
    setIsEditing(true);
    setModalVisible(true);
  };

  const handleDeleteNews = (id: string) => {
    setNewsToDelete(id);
    setDeleteModalVisible(true);
  };

  const confirmDelete = async () => {
    if (newsToDelete) {
      setIsDeleting(true);
      try {
        deleteNews(newsToDelete);
        setDeleteModalVisible(false);
        setNewsToDelete(null);
        
        // Show success message
        Alert.alert("Успіх", "Новину успішно видалено");
      } catch (error) {
        Alert.alert("Помилка", "Не вдалося видалити новину");
        console.error(error);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const handleSaveNews = () => {
    if (!currentNews) return;
    
    if (!currentNews.title || !currentNews.date || !currentNews.excerpt) {
      Alert.alert("Помилка", "Будь ласка, заповніть всі обов'язкові поля");
      return;
    }
    
    try {
      if (isEditing) {
        updateNews(currentNews);
      } else {
        addNews(currentNews);
      }
      
      setModalVisible(false);
      
      // Show success message
      Alert.alert("Успіх", isEditing ? "Новину успішно оновлено" : "Новину успішно додано");
    } catch (error) {
      Alert.alert("Помилка", "Не вдалося зберегти новину");
      console.error(error);
    }
  };

  const updateNewsField = (field: keyof NewsItem, value: string) => {
    if (!currentNews) return;
    setCurrentNews({ ...currentNews, [field]: value });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>{t('manageNews')}</Text>
        <TouchableOpacity 
          style={[styles.addButton, { backgroundColor: colors.primary }]}
          onPress={handleAddNews}
        >
          <Plus size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>
      
      <FlatList
        data={news}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.newsItem, { backgroundColor: colors.card }]}>
            <View style={styles.newsInfo}>
              <Text style={[styles.newsTitle, { color: colors.text }]} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={[styles.newsDate, { color: colors.accent }]}>
                {item.date}
              </Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: `${colors.primary}20` }]}
                onPress={() => handleEditNews(item)}
              >
                <Edit2 size={18} color={colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: `${colors.notification}20` }]}
                onPress={() => handleDeleteNews(item.id)}
              >
                <Trash2 size={18} color={colors.notification} />
              </TouchableOpacity>
            </View>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: colors.text }]}>
              Немає новин для відображення
            </Text>
            <Button
              title="Додати новину"
              onPress={handleAddNews}
              variant="primary"
              style={{ marginTop: 16 }}
            />
          </View>
        }
      />
      
      {/* Модальне вікно для редагування/додавання новини */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>
                {isEditing ? t('edit') : t('add')} {t('news')}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.formContainer}>
              <Text style={[styles.label, { color: colors.text }]}>Заголовок *</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentNews?.title}
                onChangeText={(text) => updateNewsField("title", text)}
                placeholder="Заголовок новини"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Дата *</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentNews?.date}
                onChangeText={(text) => updateNewsField("date", text)}
                placeholder="напр. 20 травня 2025"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Автор</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentNews?.author}
                onChangeText={(text) => updateNewsField("author", text)}
                placeholder="Ім'я автора"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Короткий опис *</Text>
              <TextInput
                style={[styles.textArea, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border, minHeight: 80 }]}
                value={currentNews?.excerpt}
                onChangeText={(text) => updateNewsField("excerpt", text)}
                placeholder="Короткий опис новини"
                placeholderTextColor={colors.accent}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Повний текст</Text>
              <TextInput
                style={[styles.textArea, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentNews?.content}
                onChangeText={(text) => updateNewsField("content", text)}
                placeholder="Повний текст новини"
                placeholderTextColor={colors.accent}
                multiline
                numberOfLines={6}
                textAlignVertical="top"
              />
              
              <Text style={[styles.label, { color: colors.text }]}>URL зображення</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentNews?.imageUrl}
                onChangeText={(text) => updateNewsField("imageUrl", text)}
                placeholder="https://example.com/image.jpg"
                placeholderTextColor={colors.accent}
              />
            </ScrollView>
            
            <View style={styles.modalFooter}>
              <Button
                title={t('cancel')}
                onPress={() => setModalVisible(false)}
                variant="secondary"
                style={{ flex: 1 }}
              />
              <Button
                title={t('save')}
                onPress={handleSaveNews}
                variant="primary"
                style={{ flex: 1 }}
              />
            </View>
          </View>
        </View>
      </Modal>
      
      {/* Модальне вікно підтвердження видалення */}
      <Modal
        visible={deleteModalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setDeleteModalVisible(false)}
      >
        <View style={styles.deleteModalContainer}>
          <View style={[styles.deleteModalContent, { backgroundColor: colors.background }]}>
            <Text style={[styles.deleteModalTitle, { color: colors.text }]}>
              {t('confirmDelete')}
            </Text>
            <Text style={[styles.deleteModalText, { color: colors.accent }]}>
              Ви впевнені, що хочете видалити цю новину?
            </Text>
            <View style={styles.deleteModalButtons}>
              <Button
                title={t('no')}
                onPress={() => setDeleteModalVisible(false)}
                variant="secondary"
                style={{ flex: 1 }}
                disabled={isDeleting}
              />
              <Button
                title={t('yes')}
                onPress={confirmDelete}
                variant="primary"
                style={{ flex: 1 }}
                isLoading={isDeleting}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
  },
  newsItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  newsInfo: {
    flex: 1,
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  newsDate: {
    fontSize: 14,
  },
  actions: {
    flexDirection: "row",
    gap: 8,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    margin: 20,
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  formContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  textArea: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingTop: 12,
    marginBottom: 16,
    minHeight: 120,
  },
  modalFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  deleteModalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  deleteModalContent: {
    width: "80%",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  deleteModalTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
    textAlign: "center",
  },
  deleteModalText: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },
  deleteModalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
  },
});