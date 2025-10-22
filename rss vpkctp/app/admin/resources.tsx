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
import { Resource } from "@/mocks/resources";
import { useDataStore } from "@/store/dataStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";
import { useAuthStore } from "@/store/authStore";

export default function AdminResourcesScreen() {
  const { resources, addResource, updateResource, deleteResource } = useDataStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentResource, setCurrentResource] = useState<Resource | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [resourceToDelete, setResourceToDelete] = useState<string | null>(null);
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

  const handleAddResource = () => {
    setCurrentResource({
      id: String(Date.now()),
      title: "",
      description: "",
      icon: "book",
      link: "",
    });
    setIsEditing(false);
    setModalVisible(true);
  };

  const handleEditResource = (resource: Resource) => {
    setCurrentResource(resource);
    setIsEditing(true);
    setModalVisible(true);
  };

  const handleDeleteResource = (id: string) => {
    setResourceToDelete(id);
    setDeleteModalVisible(true);
  };

  const confirmDelete = async () => {
    if (resourceToDelete) {
      setIsDeleting(true);
      try {
        deleteResource(resourceToDelete);
        setDeleteModalVisible(false);
        setResourceToDelete(null);
        
        // Show success message
        Alert.alert("Успіх", "Ресурс успішно видалено");
      } catch (error) {
        Alert.alert("Помилка", "Не вдалося видалити ресурс");
        console.error(error);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const handleSaveResource = () => {
    if (!currentResource) return;
    
    if (!currentResource.title || !currentResource.description) {
      Alert.alert("Помилка", "Будь ласка, заповніть всі обов'язкові поля");
      return;
    }
    
    try {
      if (isEditing) {
        updateResource(currentResource);
      } else {
        addResource(currentResource);
      }
      
      setModalVisible(false);
      
      // Show success message
      Alert.alert("Успіх", isEditing ? "Ресурс успішно оновлено" : "Ресурс успішно додано");
    } catch (error) {
      Alert.alert("Помилка", "Не вдалося зберегти ресурс");
      console.error(error);
    }
  };

  const updateResourceField = (field: keyof Resource, value: string) => {
    if (!currentResource) return;
    setCurrentResource({ ...currentResource, [field]: value });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>{t('manageResources')}</Text>
        <TouchableOpacity 
          style={[styles.addButton, { backgroundColor: colors.primary }]}
          onPress={handleAddResource}
        >
          <Plus size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>
      
      <FlatList
        data={resources}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.resourceItem, { backgroundColor: colors.card }]}>
            <View style={styles.resourceInfo}>
              <Text style={[styles.resourceTitle, { color: colors.text }]}>
                {item.title}
              </Text>
              <Text style={[styles.resourceDescription, { color: colors.accent }]} numberOfLines={1}>
                {item.description}
              </Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: `${colors.primary}20` }]}
                onPress={() => handleEditResource(item)}
              >
                <Edit2 size={18} color={colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: `${colors.notification}20` }]}
                onPress={() => handleDeleteResource(item.id)}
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
              Немає ресурсів для відображення
            </Text>
            <Button
              title="Додати ресурс"
              onPress={handleAddResource}
              variant="primary"
              style={{ marginTop: 16 }}
            />
          </View>
        }
      />
      
      {/* Модальне вікно для редагування/додавання ресурсу */}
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
                {isEditing ? t('edit') : t('add')} {t('resources')}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.formContainer}>
              <Text style={[styles.label, { color: colors.text }]}>Назва *</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentResource?.title}
                onChangeText={(text) => updateResourceField("title", text)}
                placeholder="Назва ресурсу"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Опис *</Text>
              <TextInput
                style={[styles.textArea, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentResource?.description}
                onChangeText={(text) => updateResourceField("description", text)}
                placeholder="Опис ресурсу"
                placeholderTextColor={colors.accent}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Іконка</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentResource?.icon}
                onChangeText={(text) => updateResourceField("icon", text)}
                placeholder="Назва іконки (напр. book, calendar, map)"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Посилання</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentResource?.link}
                onChangeText={(text) => updateResourceField("link", text)}
                placeholder="/resources/example або https://example.com"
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
                onPress={handleSaveResource}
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
              Ви впевнені, що хочете видалити цей ресурс?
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
  resourceItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  resourceInfo: {
    flex: 1,
  },
  resourceTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  resourceDescription: {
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
    minHeight: 80,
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