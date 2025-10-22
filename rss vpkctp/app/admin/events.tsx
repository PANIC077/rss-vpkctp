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
import { Event } from "@/mocks/events";
import { useDataStore } from "@/store/dataStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";
import { useAuthStore } from "@/store/authStore";

export default function AdminEventsScreen() {
  const { events, addEvent, updateEvent, deleteEvent } = useDataStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentEvent, setCurrentEvent] = useState<Event | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [eventToDelete, setEventToDelete] = useState<string | null>(null);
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

  const handleAddEvent = () => {
    setCurrentEvent({
      id: String(Date.now()),
      title: "",
      date: "",
      time: "",
      location: "",
      description: "",
      imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2071&auto=format&fit=crop",
      registrationLink: "",
    });
    setIsEditing(false);
    setModalVisible(true);
  };

  const handleEditEvent = (event: Event) => {
    setCurrentEvent(event);
    setIsEditing(true);
    setModalVisible(true);
  };

  const handleDeleteEvent = (id: string) => {
    setEventToDelete(id);
    setDeleteModalVisible(true);
  };

  const confirmDelete = async () => {
    if (eventToDelete) {
      setIsDeleting(true);
      try {
        deleteEvent(eventToDelete);
        setDeleteModalVisible(false);
        setEventToDelete(null);
        
        // Show success message
        Alert.alert("Успіх", "Подію успішно видалено");
      } catch (error) {
        Alert.alert("Помилка", "Не вдалося видалити подію");
        console.error(error);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const handleSaveEvent = () => {
    if (!currentEvent) return;
    
    if (!currentEvent.title || !currentEvent.date || !currentEvent.location) {
      Alert.alert("Помилка", "Будь ласка, заповніть всі обов'язкові поля");
      return;
    }
    
    try {
      if (isEditing) {
        updateEvent(currentEvent);
      } else {
        addEvent(currentEvent);
      }
      
      setModalVisible(false);
      
      // Show success message
      Alert.alert("Успіх", isEditing ? "Подію успішно оновлено" : "Подію успішно додано");
    } catch (error) {
      Alert.alert("Помилка", "Не вдалося зберегти подію");
      console.error(error);
    }
  };

  const updateEventField = (field: keyof Event, value: string) => {
    if (!currentEvent) return;
    setCurrentEvent({ ...currentEvent, [field]: value });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Керування подіями</Text>
        <TouchableOpacity 
          style={[styles.addButton, { backgroundColor: colors.primary }]}
          onPress={handleAddEvent}
        >
          <Plus size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>
      
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.eventItem, { backgroundColor: colors.card }]}>
            <View style={styles.eventInfo}>
              <Text style={[styles.eventTitle, { color: colors.text }]} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={[styles.eventDate, { color: colors.accent }]}>
                {item.date}
              </Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: `${colors.primary}20` }]}
                onPress={() => handleEditEvent(item)}
              >
                <Edit2 size={18} color={colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: `${colors.notification}20` }]}
                onPress={() => handleDeleteEvent(item.id)}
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
              Немає подій для відображення
            </Text>
            <Button
              title="Додати подію"
              onPress={handleAddEvent}
              variant="primary"
              style={{ marginTop: 16 }}
            />
          </View>
        }
      />
      
      {/* Модальне вікно для редагування/додавання події */}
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
                {isEditing ? "Редагувати" : "Додати"} подію
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.formContainer}>
              <Text style={[styles.label, { color: colors.text }]}>Назва *</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentEvent?.title}
                onChangeText={(text) => updateEventField("title", text)}
                placeholder="Назва події"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Дата *</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentEvent?.date}
                onChangeText={(text) => updateEventField("date", text)}
                placeholder="напр. 15 червня 2025"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Час</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentEvent?.time}
                onChangeText={(text) => updateEventField("time", text)}
                placeholder="напр. 10:00 - 16:00"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Місце *</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentEvent?.location}
                onChangeText={(text) => updateEventField("location", text)}
                placeholder="Місце проведення"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Опис</Text>
              <TextInput
                style={[styles.textArea, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentEvent?.description}
                onChangeText={(text) => updateEventField("description", text)}
                placeholder="Опис події"
                placeholderTextColor={colors.accent}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
              
              <Text style={[styles.label, { color: colors.text }]}>URL зображення</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentEvent?.imageUrl}
                onChangeText={(text) => updateEventField("imageUrl", text)}
                placeholder="https://example.com/image.jpg"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Посилання для реєстрації</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentEvent?.registrationLink}
                onChangeText={(text) => updateEventField("registrationLink", text)}
                placeholder="https://forms.example.com/registration"
                placeholderTextColor={colors.accent}
                keyboardType="url"
                autoCapitalize="none"
              />
            </ScrollView>
            
            <View style={styles.modalFooter}>
              <Button
                title="Скасувати"
                onPress={() => setModalVisible(false)}
                variant="secondary"
                style={{ flex: 1 }}
              />
              <Button
                title="Зберегти"
                onPress={handleSaveEvent}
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
              Підтвердження видалення
            </Text>
            <Text style={[styles.deleteModalText, { color: colors.accent }]}>
              Ви впевнені, що хочете видалити цю подію?
            </Text>
            <View style={styles.deleteModalButtons}>
              <Button
                title="Ні"
                onPress={() => setDeleteModalVisible(false)}
                variant="secondary"
                style={{ flex: 1 }}
                disabled={isDeleting}
              />
              <Button
                title="Так"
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
  eventItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  eventDate: {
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
    minHeight: 100,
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