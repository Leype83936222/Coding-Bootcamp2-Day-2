import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";

export default function ProfileScreen() {
  // Static user info
  const user = {
    name: "Regil Tagalogon",
    email: "Regiltagalogon@gmail.com",
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4NteGNB9-vROwuhRSJ5MQDVdw_8voVhNMwg&s",
  };

  // Static orders
  const orders = [
    { id: "1", item: "Classic Red Roses", date: "Aug 20, 2025", price: 1299 },
    { id: "2", item: "Sunshine Sunflowers", date: "Aug 18, 2025", price: 899 },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>
        <TouchableOpacity style={styles.editBtn}>
          <Text style={styles.editBtnText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Order History */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🛒 Order History</Text>
        {orders.map((order) => (
          <View key={order.id} style={styles.orderCard}>
            <Text style={styles.orderItem}>{order.item}</Text>
            <Text style={styles.orderDate}>{order.date}</Text>
            <Text style={styles.orderPrice}>₱{order.price.toLocaleString()}</Text>
          </View>
        ))}
      </View>

      {/* Settings Buttons */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚙️ Settings</Text>
        <TouchableOpacity style={styles.settingBtn}>
          <Text style={styles.settingBtnText}>Change Password</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingBtn}>
          <Text style={styles.settingBtnText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  profileHeader: { alignItems: "center", marginBottom: 24 },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 12 },
  name: { fontSize: 20, fontWeight: "bold" },
  email: { fontSize: 14, color: "#555", marginBottom: 12 },
  editBtn: {
    backgroundColor: "#e91e63",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  editBtnText: { color: "white", fontWeight: "600" },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 12 },
  orderCard: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  orderItem: { fontSize: 14, fontWeight: "600" },
  orderDate: { fontSize: 12, color: "#777" },
  orderPrice: { fontSize: 14, fontWeight: "bold", color: "#e91e63" },
  settingBtn: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  settingBtnText: { fontSize: 14, fontWeight: "600" },
});
