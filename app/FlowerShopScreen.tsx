// app/(tabs)/FlowerShopScreen.tsx
// Static flower shop layout with Expo Router tab navigation support
// Place this file under app/(tabs)/ so it automatically becomes a Tab screen

import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ScrollView } from 'react-native';

const FLOWERS = [
  {
    id: 'rose-bouquet',
    name: 'Classic Red Roses',
    price: 1299,
    description: 'A dozen long-stem red roses with baby breath and ribbon.',
    image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=800&q=60',
  },
  {
    id: 'sunflower-gift',
    name: 'Sunshine Sunflowers',
    price: 899,
    description: 'Bright sunflowers arranged in a rustic wrap — cheerful and warm.',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=60',
  },
  {
    id: 'lily-elegance',
    name: 'Elegant Lilies',
    price: 1099,
    description: 'White lilies in a minimalist glass vase — clean and elegant.',
    image: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?auto=format&fit=crop&w=800&q=60',
  },
  {
    id: 'mixed-pastel',
    name: 'Pastel Mix',
    price: 999,
    description: 'Soft pastel mixed bouquet — great for birthdays and new babies.',
    image: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=800&q=60',
  },
];

export default function FlowerShopScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>🌸 FlowerShop</Text>
      </View>

      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Send love with flowers</Text>
        <Text style={styles.heroText}>
          Hand-picked bouquets arranged by local florists. Same-day delivery available.
        </Text>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&w=1000&q=60' }}
          style={styles.heroImage}
        />
      </View>

      {/* Product Grid */}
      <Text style={styles.sectionTitle}>Featured Bouquets</Text>
      <FlatList
        data={FLOWERS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.productGrid}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.cardImage} />
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardDesc}>{item.description}</Text>
              <View style={styles.cardFooter}>
                <Text style={styles.cardPrice}>₱{item.price.toLocaleString()}</Text>
                <TouchableOpacity style={styles.addBtn}>
                  <Text style={styles.addBtnText}>Add</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© {new Date().getFullYear()} FlowerShop</Text>
        <Text style={styles.footerText}>support@flowershop.local</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  header: {
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  logo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#e91e63',
  },
  hero: {
    padding: 16,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  heroText: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 12,
  },
  heroImage: {
    width: '100%',
    height: 180,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginLeft: 16,
    marginBottom: 8,
  },
  productGrid: {
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  cardImage: {
    width: '100%',
    height: 140,
  },
  cardBody: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardPrice: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  addBtn: {
    backgroundColor: '#e91e63',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  addBtnText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  footer: {
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    marginTop: 16,
  },
  footerText: {
    fontSize: 12,
    color: '#555',
  },
});
