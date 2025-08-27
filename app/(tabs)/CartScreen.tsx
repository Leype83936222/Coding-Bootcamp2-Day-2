import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from "react-native";

export default function CartScreen() {
  // Static cart products
  const cartItems = [
    {
      id: "1",
      name: "Classic Red Roses",
      price: 1299,
      quantity: 1,
      image: "https://images.contentstack.io/v3/assets/bltcedd8dbd5891265b/blt134818d279038650/6668df6434f6fb5cd48aac34/beautiful-flowers-rose.jpeg?q=70&width=3840&auto=webp",
    },
    {
      id: "2",
      name: "Sunshine Sunflowers",
      price: 899,
      quantity: 2,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl4pZpkKkzn0Tc6Thy_IUmLG3IaEtCh3R0sA&s",
    },
  ];

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.title}>🛒 Your Cart</Text>

      {cartItems.map((item) => (
        <View key={item.id} style={styles.card}>
          <Image source={{ uri: item.image }} style={styles.cardImage} />
          <View style={styles.cardBody}>
            <Text style={styles.cardName}>{item.name}</Text>
            <Text style={styles.cardQuantity}>Quantity: {item.quantity}</Text>
            <Text style={styles.cardPrice}>₱{(item.price * item.quantity).toLocaleString()}</Text>
            <TouchableOpacity style={styles.removeBtn}>
              <Text style={styles.removeBtnText}>Remove</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      {/* Total Section */}
      <View style={styles.totalSection}>
        <Text style={styles.totalText}>Total:</Text>
        <Text style={styles.totalAmount}>₱{totalPrice.toLocaleString()}</Text>
      </View>

      {/* Checkout Button */}
      <TouchableOpacity style={styles.checkoutBtn}>
        <Text style={styles.checkoutText}>Proceed to Checkout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 16, textAlign: "center" },
  card: {
    flexDirection: "row",
    backgroundColor: "white",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  cardImage: { width: 100, height: 100 },
  cardBody: { flex: 1, padding: 12, justifyContent: "space-between" },
  cardName: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  cardQuantity: { fontSize: 14, color: "#555" },
  cardPrice: { fontSize: 14, fontWeight: "bold", marginTop: 4 },
  removeBtn: { backgroundColor: "#e91e63", paddingVertical: 6, paddingHorizontal: 10, borderRadius: 6, alignSelf: "flex-start", marginTop: 6 },
  removeBtnText: { color: "white", fontWeight: "600", fontSize: 12 },
  totalSection: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 12, paddingHorizontal: 8, backgroundColor: "white", borderRadius: 12, marginBottom: 16 },
  totalText: { fontSize: 16, fontWeight: "bold" },
  totalAmount: { fontSize: 16, fontWeight: "bold", color: "#e91e63" },
  checkoutBtn: { backgroundColor: "#e91e63", paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  checkoutText: { color: "white", fontSize: 16, fontWeight: "bold" },
});
