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
import { Project } from "@/mocks/projects";
import { useDataStore } from "@/store/dataStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";
import { useAuthStore } from "@/store/authStore";

export default function AdminProjectsScreen() {
  const { projects, addProject, updateProject, deleteProject } = useDataStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);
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

  const handleAddProject = () => {
    setCurrentProject({
      id: String(Date.now()),
      title: "",
      date: "",
      status: "planned",
      description: "",
      imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
      coordinator: "",
      participants: [""]
    });
    setIsEditing(false);
    setModalVisible(true);
  };

  const handleEditProject = (project: Project) => {
    setCurrentProject({
      ...project,
      participants: [...project.participants]
    });
    setIsEditing(true);
    setModalVisible(true);
  };

  const handleDeleteProject = (id: string) => {
    setProjectToDelete(id);
    setDeleteModalVisible(true);
  };

  const confirmDelete = async () => {
    if (projectToDelete) {
      setIsDeleting(true);
      try {
        deleteProject(projectToDelete);
        setDeleteModalVisible(false);
        setProjectToDelete(null);
        
        // Show success message
        Alert.alert("Успіх", "Проект успішно видалено");
      } catch (error) {
        Alert.alert("Помилка", "Не вдалося видалити проект");
        console.error(error);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const handleSaveProject = () => {
    if (!currentProject) return;
    
    if (!currentProject.title || !currentProject.date || !currentProject.description) {
      Alert.alert("Помилка", "Будь ласка, заповніть всі обов'язкові поля");
      return;
    }
    
    try {
      // Filter out empty participants
      const filteredProject = {
        ...currentProject,
        participants: currentProject.participants.filter(p => p.trim() !== "")
      };
      
      if (isEditing) {
        updateProject(filteredProject);
      } else {
        addProject(filteredProject);
      }
      
      setModalVisible(false);
      
      // Show success message
      Alert.alert("Успіх", isEditing ? "Проект успішно оновлено" : "Проект успішно додано");
    } catch (error) {
      Alert.alert("Помилка", "Не вдалося зберегти проект");
      console.error(error);
    }
  };

  const updateProjectField = (field: keyof Project, value: string | string[]) => {
    if (!currentProject) return;
    setCurrentProject({ ...currentProject, [field]: value });
  };

  const updateParticipant = (index: number, value: string) => {
    if (!currentProject) return;
    const updatedParticipants = [...currentProject.participants];
    updatedParticipants[index] = value;
    setCurrentProject({ ...currentProject, participants: updatedParticipants });
  };

  const addParticipant = () => {
    if (!currentProject) return;
    setCurrentProject({
      ...currentProject,
      participants: [...currentProject.participants, ""]
    });
  };

  const removeParticipant = (index: number) => {
    if (!currentProject) return;
    const updatedParticipants = [...currentProject.participants];
    updatedParticipants.splice(index, 1);
    setCurrentProject({ ...currentProject, participants: updatedParticipants });
  };

  const getStatusText = (status: string) => {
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

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Керування проектами</Text>
        <TouchableOpacity 
          style={[styles.addButton, { backgroundColor: colors.primary }]}
          onPress={handleAddProject}
        >
          <Plus size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>
      
      <FlatList
        data={projects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.projectItem, { backgroundColor: colors.card }]}>
            <View style={styles.projectInfo}>
              <Text style={[styles.projectTitle, { color: colors.text }]} numberOfLines={1}>
                {item.title}
              </Text>
              <View style={styles.projectMeta}>
                <Text style={[styles.projectDate, { color: colors.accent }]}>
                  {item.date}
                </Text>
                <Text style={[styles.projectStatus, { 
                  color: item.status === 'completed' ? colors.success : 
                         item.status === 'in-progress' ? colors.primary : colors.accent 
                }]}>
                  {getStatusText(item.status)}
                </Text>
              </View>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: `${colors.primary}20` }]}
                onPress={() => handleEditProject(item)}
              >
                <Edit2 size={18} color={colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: `${colors.notification}20` }]}
                onPress={() => handleDeleteProject(item.id)}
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
              Немає проектів для відображення
            </Text>
            <Button
              title="Додати проект"
              onPress={handleAddProject}
              variant="primary"
              style={{ marginTop: 16 }}
            />
          </View>
        }
      />
      
      {/* Модальне вікно для редагування/додавання проекту */}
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
                {isEditing ? "Редагувати" : "Додати"} проект
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.formContainer}>
              <Text style={[styles.label, { color: colors.text }]}>Назва *</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentProject?.title}
                onChangeText={(text) => updateProjectField("title", text)}
                placeholder="Назва проекту"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Дата *</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentProject?.date}
                onChangeText={(text) => updateProjectField("date", text)}
                placeholder="напр. Вересень 2025"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Статус</Text>
              <View style={styles.statusContainer}>
                <TouchableOpacity
                  style={[
                    styles.statusButton,
                    { 
                      backgroundColor: currentProject?.status === 'planned' ? `${colors.accent}20` : 'transparent',
                      borderColor: colors.border
                    }
                  ]}
                  onPress={() => updateProjectField("status", "planned")}
                >
                  <Text style={[styles.statusText, { color: colors.accent }]}>Заплановано</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[
                    styles.statusButton,
                    { 
                      backgroundColor: currentProject?.status === 'in-progress' ? `${colors.primary}20` : 'transparent',
                      borderColor: colors.border
                    }
                  ]}
                  onPress={() => updateProjectField("status", "in-progress")}
                >
                  <Text style={[styles.statusText, { color: colors.primary }]}>В процесі</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[
                    styles.statusButton,
                    { 
                      backgroundColor: currentProject?.status === 'completed' ? `${colors.success}20` : 'transparent',
                      borderColor: colors.border
                    }
                  ]}
                  onPress={() => updateProjectField("status", "completed")}
                >
                  <Text style={[styles.statusText, { color: colors.success }]}>Завершено</Text>
                </TouchableOpacity>
              </View>
              
              <Text style={[styles.label, { color: colors.text }]}>Координатор</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentProject?.coordinator}
                onChangeText={(text) => updateProjectField("coordinator", text)}
                placeholder="Ім'я координатора проекту"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Опис *</Text>
              <TextInput
                style={[styles.textArea, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentProject?.description}
                onChangeText={(text) => updateProjectField("description", text)}
                placeholder="Детальний опис проекту"
                placeholderTextColor={colors.accent}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
              
              <Text style={[styles.label, { color: colors.text }]}>URL зображення</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentProject?.imageUrl}
                onChangeText={(text) => updateProjectField("imageUrl", text)}
                placeholder="https://example.com/image.jpg"
                placeholderTextColor={colors.accent}
              />
              
              <View style={styles.participantsHeader}>
                <Text style={[styles.label, { color: colors.text, flex: 1 }]}>Учасники</Text>
                <TouchableOpacity 
                  style={[styles.addParticipantButton, { backgroundColor: colors.primary }]}
                  onPress={addParticipant}
                >
                  <Plus size={16} color="#ffffff" />
                </TouchableOpacity>
              </View>
              
              {currentProject?.participants.map((participant, index) => (
                <View key={index} style={styles.participantRow}>
                  <TextInput
                    style={[
                      styles.input, 
                      styles.participantInput, 
                      { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }
                    ]}
                    value={participant}
                    onChangeText={(text) => updateParticipant(index, text)}
                    placeholder="Назва організації або групи"
                    placeholderTextColor={colors.accent}
                  />
                  {currentProject.participants.length > 1 && (
                    <TouchableOpacity 
                      style={[styles.removeParticipantButton, { backgroundColor: `${colors.notification}20` }]}
                      onPress={() => removeParticipant(index)}
                    >
                      <X size={16} color={colors.notification} />
                    </TouchableOpacity>
                  )}
                </View>
              ))}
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
                onPress={handleSaveProject}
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
              Ви впевнені, що хочете видалити цей проект?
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
  projectItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  projectInfo: {
    flex: 1,
  },
  projectTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  projectMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  projectDate: {
    fontSize: 14,
  },
  projectStatus: {
    fontSize: 14,
    fontWeight: "500",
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
  statusContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    gap: 8,
  },
  statusButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  statusText: {
    fontSize: 14,
    fontWeight: "500",
  },
  participantsHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  addParticipantButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  participantRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  participantInput: {
    flex: 1,
  },
  removeParticipantButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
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