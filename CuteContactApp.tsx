import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  StyleSheet,
} from "react-native";

type Contact = {
  id: number;
  name: string;
  phone: string;
};

const CuteContactApp = () => {
  // ---------------- ĐỊNH NGHĨA BIẾN ----------------
  const [contacts, setContacts] = useState<Contact[]>([
    { id: 1, name: "Linh", phone: "0889333444" },
    { id: 2, name: "Hung", phone: "0883921152" },
    { id: 3, name: "Thanh", phone: "0325325262" },
  ]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [searchText, setSearchText] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  // ---------------- HÀM THÊM LIÊN HỆ ----------------
  const addContact = () => {
    if (!name || !phone) {
      Alert.alert("Lỗi", "Vui lòng nhập đủ tên và số điện thoại!");
      return;
    }
    const newContact: Contact = {
      id: contacts.length + 1,
      name,
      phone,
    };
    setContacts([...contacts, newContact]);
    setName("");
    setPhone("");
  };

  // ---------------- HÀM SỬA LIÊN HỆ ----------------
  const editContact = (contact: Contact) => {
    setName(contact.name);
    setPhone(contact.phone);
    setEditingId(contact.id);
  };

  // ---------------- HÀM CẬP NHẬT LIÊN HỆ ----------------
  const updateContact = () => {
    if (editingId === null) return;
    const updated = contacts.map((c) =>
      c.id === editingId ? { ...c, name, phone } : c
    );
    setContacts(updated);
    setEditingId(null);
    setName("");
    setPhone("");
  };

  // ---------------- HÀM XÓA LIÊN HỆ ----------------
  const deleteContact = (id: number) => {
    Alert.alert("Xác nhận", "Bạn có chắc muốn xóa liên hệ này?", [
      { text: "Hủy", style: "cancel" },
      { text: "Xóa", onPress: () => setContacts(contacts.filter((c) => c.id !== id)) },
    ]);
  };

  // ---------------- HÀM TÌM KIẾM LIÊN HỆ ----------------
  const searchContact = () => {
    if (!searchText) return;
    const filtered = contacts.filter((c) =>
      c.name.toLowerCase().includes(searchText.toLowerCase())
    );
    setContacts(filtered);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📒 Danh Bạ Cute</Text>

      <TextInput
        style={styles.input}
        placeholder="🌸 Nhập tên"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="📱 Nhập số điện thoại"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      {editingId ? (
        <TouchableOpacity style={styles.button} onPress={updateContact}>
          <Text style={styles.buttonText}>✏️ CẬP NHẬT</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.button} onPress={addContact}>
          <Text style={styles.buttonText}>➕ THÊM</Text>
        </TouchableOpacity>
      )}

      <TextInput
        style={styles.search}
        placeholder="🔍 Tìm kiếm..."
        value={searchText}
        onChangeText={setSearchText}
        onSubmitEditing={searchContact}
      />

      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.contactItem}>
            <Text style={styles.contactText}>👤 {item.name} - {item.phone}</Text>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => editContact(item)}>
                <Text style={styles.edit}>✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteContact(item.id)}>
                <Text style={styles.delete}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default CuteContactApp;

// ---------------- STYLE ----------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffe6f2",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#ff66b2",
    textAlign: "center",
    marginVertical: 15,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#ffcce0",
  },
  button: {
    backgroundColor: "#ff66b2",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  search: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ffb3d9",
    marginBottom: 10,
  },
   contactItem: {
    backgroundColor: "#ffe4e1",
    padding: 12,
    borderRadius: 10,
    marginVertical: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#ffe4e1",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  contactText: {
    fontSize: 16,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
  },
  edit: {
    color: "#007bff",
    marginRight: 12,
  },
  delete: {
    color: "red",
  },
});
