import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function RewardsPage() {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.rewardsHeader}>
          <Text style={styles.reardsTitle}>Reward Store</Text>
          <View style={styles.pointsBadge}>
            <Text style={styles.pointsBadgeText}>250 points available</Text>
          </View>
        </View>

        {/* Success Message */}
        <View style={styles.successMessage}>
          <Ionicons name="checkmark-circle" size={20} color="#00C851" />
          <Text style={styles.successText}>
            Voucher redeemed successfully! Check your profile for redemption details.
          </Text>
        </View>

        {/* Category Filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
          <TouchableOpacity style={[styles.categoryButton, styles.activeCategoryButton]}>
            <Ionicons name="apps" size={16} color="white" />
            <Text style={[styles.categoryText, styles.activeCategoryText]}>All</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryButton}>
            <Ionicons name="cafe" size={16} color="#666" />
            <Text style={styles.categoryText}>Food &amp; Drink</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryButton}>
            <Ionicons name="bag" size={16} color="#666" />
            <Text style={styles.categoryText}>Shopping</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.categoryButton}>
            <Ionicons name="leaf" size={16} color="#666" />
            <Text style={styles.categoryText}>Eco Products</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Rewards List */}
        <View style={styles.rewardsList}>
          {/* Coffee Shop Voucher - Redeemed */}
          <View style={styles.rewardItem}>
            <View style={styles.rewardImageContainer}>
              <View style={styles.placeholderImage}>
                <Ionicons name="cafe" size={24} color="#8B4513" />
              </View>
            </View>
            <View style={styles.rewardDetails}>
              <View style={styles.rewardHeader}>
                <Ionicons name="cafe" size={16} color="#666" />
                <Text style={styles.rewardName}>Coffee Shop Voucher</Text>
                <View style={styles.popularBadge}>
                  <Text style={styles.popularText}>Popular</Text>
                </View>
              </View>
              <Text style={styles.rewardPoints}>500 pts</Text>
              <Text style={styles.rewardDescription}>Get $5 off at participating coffee shops</Text>
              <Text style={styles.expiryText}>Expires in 30 days</Text>
            </View>
            <TouchableOpacity style={styles.redeemedButton}>
              <Ionicons name="checkmark" size={16} color="white" />
              <Text style={styles.redeemedButtonText}>Redeemed</Text>
            </TouchableOpacity>
          </View>

          {/* Restaurant Discount */}
          <View style={styles.rewardItem}>
            <View style={styles.rewardImageContainer}>
              <View style={styles.placeholderImage}>
                <Ionicons name="restaurant" size={24} color="#D2691E" />
              </View>
            </View>
            <View style={styles.rewardDetails}>
              <View style={styles.rewardHeader}>
                <Ionicons name="restaurant" size={16} color="#666" />
                <Text style={styles.rewardName}>Restaurant Discount</Text>
                <Text style={styles.rewardValue}>$10</Text>
              </View>
              <Text style={styles.rewardPoints}>1000 pts</Text>
              <Text style={styles.rewardDescription}>$10 off your next dining experience</Text>
              <Text style={styles.expiryText}>Expires in 45 days</Text>
            </View>
            <TouchableOpacity style={styles.needMoreButton}>
              <Text style={styles.needMoreButtonText}>Need 750 more</Text>
            </TouchableOpacity>
          </View>

          {/* Grocery Store Credit */}
          <View style={styles.rewardItem}>
            <View style={styles.rewardImageContainer}>
              <View style={styles.placeholderImage}>
                <Ionicons name="basket" size={24} color="#228B22" />
              </View>
            </View>
            <View style={styles.rewardDetails}>
              <View style={styles.rewardHeader}>
                <Ionicons name="basket" size={16} color="#666" />
                <Text style={styles.rewardName}>Grocery Store Credit</Text>
                <Text style={styles.rewardValue}>$15</Text>
              </View>
              <Text style={styles.rewardPoints}>1500 pts</Text>
              <Text style={styles.rewardDescription}>$15 store credit for grocery shopping</Text>
              <Text style={styles.expiryText}>Expires in 60 days</Text>
            </View>
            <TouchableOpacity style={styles.needMoreButton}>
              <Text style={styles.needMoreButtonText}>Need 1250 more</Text>
            </TouchableOpacity>
          </View>

          {/* Eco-Friendly Products */}
          <View style={styles.rewardItem}>
            <View style={styles.rewardImageContainer}>
              <View style={styles.placeholderImage}>
                <Ionicons name="leaf" size={24} color="#32CD32" />
              </View>
            </View>
            <View style={styles.rewardDetails}>
              <View style={styles.rewardHeader}>
                <Ionicons name="leaf" size={16} color="#666" />
                <Text style={styles.rewardName}>Eco-Friendly Products</Text>
                <Text style={styles.rewardValue}>$8</Text>
              </View>
              <Text style={styles.rewardPoints}>800 pts</Text>
              <Text style={styles.rewardDescription}>$8 off sustainable household items</Text>
              <Text style={styles.expiryText}>Expires in 90 days</Text>
            </View>
            <TouchableOpacity style={styles.needMoreButton}>
              <Text style={styles.needMoreButtonText}>Need 550 more</Text>
            </TouchableOpacity>
          </View>

          {/* Premium Coffee Bundle */}
          <View style={styles.rewardItem}>
            <View style={styles.rewardImageContainer}>
              <View style={styles.placeholderImage}>
                <Ionicons name="gift" size={24} color="#8B4513" />
              </View>
            </View>
            <View style={styles.rewardDetails}>
              <View style={styles.rewardHeader}>
                <Ionicons name="gift" size={16} color="#666" />
                <Text style={styles.rewardName}>Premium Coffee Bundle</Text>
                <Text style={styles.rewardValue}>$20</Text>
              </View>
              <Text style={styles.rewardPoints}>2000 pts</Text>
              <Text style={styles.rewardDescription}>$20 off premium coffee subscription</Text>
              <Text style={styles.expiryText}>Expires in 30 days</Text>
            </View>
            <TouchableOpacity style={styles.needMoreButton}>
              <Text style={styles.needMoreButtonText}>Need 1750 more</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Floating Action Button -> 去扫描页 */}
        <TouchableOpacity style={styles.fab} onPress={() => router.push("/(tabs)/scan")}>
          <Ionicons name="camera" size={24} color="white" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", maxWidth: 480, marginHorizontal: "auto", width: "100%" },
  scrollView: { flex: 1 },

  // Header
  rewardsHeader: { padding: 20, paddingBottom: 0 },
  reardsTitle: { fontSize: 24, fontWeight: "bold", color: "#333", marginBottom: 12 },
  pointsBadge: {
    backgroundColor: "#e8f5e8", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, alignSelf: "flex-start",
    borderWidth: 1, borderColor: "#00C851",
  },
  pointsBadgeText: { color: "#00C851", fontSize: 12, fontWeight: "600" },

  successMessage: {
    backgroundColor: "#e8f5e8", margin: 16, padding: 16, borderRadius: 12, flexDirection: "row", alignItems: "flex-start", gap: 8,
  },
  successText: { color: "#00C851", fontSize: 14, flex: 1, fontWeight: "500" },

  // Categories
  categoryScroll: { paddingHorizontal: 16, marginBottom: 20 },
  categoryButton: {
    flexDirection: "row", alignItems: "center", backgroundColor: "white",
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, marginRight: 12, gap: 6,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3,
  },
  activeCategoryButton: { backgroundColor: "#333" },
  categoryText: { fontSize: 14, color: "#666", fontWeight: "500" },
  activeCategoryText: { color: "white" },

  // List
  rewardsList: { paddingHorizontal: 16 },
  rewardItem: {
    backgroundColor: "white", borderRadius: 12, padding: 16, marginBottom: 16, flexDirection: "row",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3,
  },
  rewardImageContainer: { marginRight: 12 },
  placeholderImage: { width: 60, height: 60, backgroundColor: "#f5f5f5", borderRadius: 8, alignItems: "center", justifyContent: "center" },
  rewardDetails: { flex: 1 },
  rewardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 4, gap: 6 },
  rewardName: { fontSize: 16, fontWeight: "600", color: "#333", flex: 1 },
  rewardValue: { fontSize: 18, fontWeight: "bold", color: "#00C851" },
  popularBadge: { backgroundColor: "#FF5722", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  popularText: { color: "white", fontSize: 10, fontWeight: "600" },
  rewardPoints: { fontSize: 14, color: "#666", marginBottom: 4 },
  rewardDescription: { fontSize: 14, color: "#666", marginBottom: 4 },
  expiryText: { fontSize: 12, color: "#999" },
  redeemedButton: {
    backgroundColor: "#999", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
    flexDirection: "row", alignItems: "center", gap: 4, height: 36,
  },
  redeemedButtonText: { color: "white", fontSize: 12, fontWeight: "600" },
  needMoreButton: { backgroundColor: "#999", paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20, alignSelf: "center" },
  needMoreButtonText: { color: "white", fontSize: 14, fontWeight: "600" },

  // FAB
  fab: {
    position: "absolute", bottom: 24, right: 20, width: 56, height: 56, backgroundColor: "#00C851",
    borderRadius: 28, alignItems: "center", justifyContent: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8, elevation: 8,
  },
});
