import { View, Text, StyleSheet, Image, FlatList, TouchableOpacity, ScrollView } from "react-native";

export default function HomeScreen() {
  // Static flower products with all flower images
  const products = [
    {
      id: "1",
      name: "Classic Red Roses",
      price: 1299,
      description: "A dozen long-stem red roses with baby breath and ribbon.",
      image:
        "https://images.contentstack.io/v3/assets/bltcedd8dbd5891265b/blt134818d279038650/6668df6434f6fb5cd48aac34/beautiful-flowers-rose.jpeg?q=70&width=3840&auto=webp",
    },
    {
      id: "2",
      name: "Sunshine Sunflowers",
      price: 899,
      description: "Bright sunflowers arranged in a rustic wrap.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl4pZpkKkzn0Tc6Thy_IUmLG3IaEtCh3R0sA&s",
    },
    {
      id: "3",
      name: "Elegant Lilies",
      price: 1099,
      description: "White lilies in a minimalist glass vase.",
      image:
        "https://images.squarespace-cdn.com/content/v1/58b5d3da9f7456597d2f8956/1640815692284-ZS1EGQZXA6YU20E8DQDD/lotus-elegance-1355.jpg?format=1000w",
    },
    {
      id: "4",
      name: "Pastel Mix",
      price: 999,
      description: "Soft pastel mixed bouquet for birthdays or gifts.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL0jZyQ5_k87oosMeJv3QhtY9UMqxAvTOhjg&s",
    },
    {
      id: "5",
      name: "Orchid Elegance",
      price: 1399,
      description: "Beautiful orchids arranged elegantly in a vase.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJq7bHuSCOrFj490z3dOvGi6RFjhmF5gHgug&s",
    },
  ];

  const renderProduct = ({ item }: { item: typeof products[0] }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardBody}>
        <Text style={styles.cardName}>{item.name}</Text>
        <Text style={styles.cardDesc}>{item.description}</Text>
        <View style={styles.cardFooter}>
          <Text style={styles.cardPrice}>₱{item.price.toLocaleString()}</Text>
          <TouchableOpacity style={styles.addBtn}>
            <Text style={styles.addBtnText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 20 }}>
      <Text style={styles.title}>Welcome to the Flower Shop 🌸</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        scrollEnabled={false} // disable FlatList scroll because ScrollView is wrapping
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f9f9f9" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 16, textAlign: "center" },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  cardImage: { width: "100%", height: 180 },
  cardBody: { padding: 12 },
  cardName: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  cardDesc: { fontSize: 12, color: "#666", marginBottom: 8 },
  cardFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  cardPrice: { fontSize: 14, fontWeight: "bold" },
  addBtn: { backgroundColor: "#e91e63", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  addBtnText: { color: "white", fontSize: 12, fontWeight: "600" },
});
