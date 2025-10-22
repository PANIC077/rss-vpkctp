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
  ScrollView,
  Image
} from "react-native";
import { useRouter } from "expo-router";
import { Edit2, Trash2, Plus, X } from "lucide-react-native";
import Button from "@/components/Button";
import { Member } from "@/mocks/members";
import { useDataStore } from "@/store/dataStore";
import { useAppTheme } from "@/hooks/useAppTheme";
import { useTranslation } from "@/hooks/useTranslation";
import { useAuthStore } from "@/store/authStore";

export default function AdminMembersScreen() {
  const { members, addMember, updateMember, deleteMember } = useDataStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentMember, setCurrentMember] = useState<Member | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState<string | null>(null);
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

  const handleAddMember = () => {
    setCurrentMember({
      id: String(Date.now()),
      name: "",
      position: "",
      department: "",
      bio: "",
      email: "",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
    });
    setIsEditing(false);
    setModalVisible(true);
  };

  const handleEditMember = (member: Member) => {
    setCurrentMember(member);
    setIsEditing(true);
    setModalVisible(true);
  };

  const handleDeleteMember = (id: string) => {
    setMemberToDelete(id);
    setDeleteModalVisible(true);
  };

  const confirmDelete = async () => {
    if (memberToDelete) {
      setIsDeleting(true);
      try {
        deleteMember(memberToDelete);
        setDeleteModalVisible(false);
        setMemberToDelete(null);
        
        // Show success message
        Alert.alert("Успіх", "Члена ради успішно видалено");
      } catch (error) {
        Alert.alert("Помилка", "Не вдалося видалити члена ради");
        console.error(error);
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const handleSaveMember = () => {
    if (!currentMember) return;
    
    if (!currentMember.name || !currentMember.position || !currentMember.email) {
      Alert.alert("Помилка", "Будь ласка, заповніть всі обов'язкові поля");
      return;
    }
    
    try {
      if (isEditing) {
        updateMember(currentMember);
      } else {
        addMember(currentMember);
      }
      
      setModalVisible(false);
      
      // Show success message
      Alert.alert("Успіх", isEditing ? "Профіль члена ради успішно оновлено" : "Члена ради успішно додано");
    } catch (error) {
      Alert.alert("Помилка", "Не вдалося зберегти члена ради");
      console.error(error);
    }
  };

  const updateMemberField = (field: keyof Member, value: string) => {
    if (!currentMember) return;
    setCurrentMember({ ...currentMember, [field]: value });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>{t('manageMembers')}</Text>
        <TouchableOpacity 
          style={[styles.addButton, { backgroundColor: colors.primary }]}
          onPress={handleAddMember}
        >
          <Plus size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>
      
      <FlatList
        data={members}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.memberItem, { backgroundColor: colors.card }]}>
            <Image source={{ uri: item.imageUrl }} style={styles.memberImage} />
            <View style={styles.memberInfo}>
              <Text style={[styles.memberName, { color: colors.text }]}>
                {item.name}
              </Text>
              <Text style={[styles.memberPosition, { color: colors.primary }]}>
                {item.position}
              </Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: `${colors.primary}20` }]}
                onPress={() => handleEditMember(item)}
              >
                <Edit2 size={18} color={colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: `${colors.notification}20` }]}
                onPress={() => handleDeleteMember(item.id)}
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
              Немає членів ради для відображення
            </Text>
            <Button
              title="Додати члена ради"
              onPress={handleAddMember}
              variant="primary"
              style={{ marginTop: 16 }}
            />
          </View>
        }
      />
      
      {/* Модальне вікно для редагування/додавання члена ради */}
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
                {isEditing ? t('edit') : t('add')} {t('council')}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <X size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.formContainer}>
              <Text style={[styles.label, { color: colors.text }]}>Ім'я *</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentMember?.name}
                onChangeText={(text) => updateMemberField("name", text)}
                placeholder="Ім'я члена ради"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Посада *</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentMember?.position}
                onChangeText={(text) => updateMemberField("position", text)}
                placeholder="напр. Голова"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Факультет</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentMember?.department}
                onChangeText={(text) => updateMemberField("department", text)}
                placeholder="напр. Комп'ютерні науки"
                placeholderTextColor={colors.accent}
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Email *</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentMember?.email}
                onChangeText={(text) => updateMemberField("email", text)}
                placeholder="email@example.com"
                placeholderTextColor={colors.accent}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              
              <Text style={[styles.label, { color: colors.text }]}>Біографія</Text>
              <TextInput
                style={[styles.textArea, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentMember?.bio}
                onChangeText={(text) => updateMemberField("bio", text)}
                placeholder="Біографія члена ради"
                placeholderTextColor={colors.accent}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
              
              <Text style={[styles.label, { color: colors.text }]}>URL зображення</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
                value={currentMember?.imageUrl}
                onChangeText={(text) => updateMemberField("imageUrl", text)}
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
                onPress={handleSaveMember}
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
              Ви впевнені, що хочете видалити цього члена ради?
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
  memberItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  memberImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  memberPosition: {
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